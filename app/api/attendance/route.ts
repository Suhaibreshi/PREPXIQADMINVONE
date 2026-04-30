import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerAuthContext, authorizeRoles } from '@/lib/auth';

export async function GET() {
  try {
    await getServerAuthContext();

    const attendance = await prisma.attendance.findMany({
      orderBy: { date: 'desc' },
      include: {
        student: { include: { user: true } },
        batch: true,
      },
      take: 20,
    });

    return NextResponse.json(
      attendance.map((record) => ({
        id: record.id,
        studentName: record.student.user.name,
        batchName: record.batch.name,
        date: record.date.toISOString(),
        status: record.status,
      }))
    );
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const { user } = await getServerAuthContext();
    authorizeRoles(user, ['ADMIN', 'TEACHER']);

    const { studentId, batchId, date, status } = await request.json();
    if (!studentId || !batchId || !date || !status) {
      return NextResponse.json({ error: 'Missing attendance fields' }, { status: 400 });
    }

    const record = await prisma.attendance.create({
      data: {
        studentId,
        batchId,
        date: new Date(date),
        status,
      },
    });

    return NextResponse.json(record);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
