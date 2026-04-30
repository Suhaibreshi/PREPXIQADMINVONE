import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerAuthContext, authorizeRoles } from '@/lib/auth';

export async function GET() {
  try {
    await getServerAuthContext();

    const batches = await prisma.batch.findMany({
      include: {
        students: true,
      },
    });

    return NextResponse.json(
      batches.map((batch) => ({
        id: batch.id,
        name: batch.name,
        grade: batch.grade,
        targetExam: batch.targetExam,
        studentCount: batch.students.length,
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

    const data = await request.json();
    const { name, grade, targetExam } = data;

    if (!name || !grade || !targetExam) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const batch = await prisma.batch.create({
      data: {
        name,
        grade,
        targetExam,
      },
    });

    return NextResponse.json(batch);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  try {
    const { user } = await getServerAuthContext();
    authorizeRoles(user, ['ADMIN', 'TEACHER']);

    const data = await request.json();
    const { id, name, grade, targetExam } = data;

    if (!id) {
      return NextResponse.json({ error: 'Missing batch id' }, { status: 400 });
    }

    const batch = await prisma.batch.update({
      where: { id },
      data: {
        name,
        grade,
        targetExam,
      },
    });

    return NextResponse.json(batch);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { user } = await getServerAuthContext();
    authorizeRoles(user, ['ADMIN']);

    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: 'Missing batch id' }, { status: 400 });
    }

    await prisma.batch.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
