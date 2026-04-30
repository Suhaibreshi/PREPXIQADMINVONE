import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerAuthContext, authorizeRoles } from '@/lib/auth';

export async function GET() {
  try {
    await getServerAuthContext();

    const students = await prisma.student.findMany({
      include: {
        user: true,
        batch: { select: { name: true } },
      },
    });

    return NextResponse.json(
      students.map((student) => ({
        id: student.id,
        name: student.user.name,
        email: student.user.email,
        className: student.className,
        targetExam: student.targetExam,
        batchName: student.batch?.name ?? null,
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
    const { name, email, className, targetExam, batchId } = data;

    if (!name || !email || !className || !targetExam) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        role: 'STUDENT',
      },
    });

    const student = await prisma.student.create({
      data: {
        userId: newUser.id,
        className,
        targetExam,
        batchId,
      },
    });

    return NextResponse.json(student);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  try {
    const { user } = await getServerAuthContext();
    authorizeRoles(user, ['ADMIN', 'TEACHER']);

    const data = await request.json();
    const { id, className, batchId, targetExam, name } = data;

    if (!id) {
      return NextResponse.json({ error: 'Missing student id' }, { status: 400 });
    }

    const student = await prisma.student.update({
      where: { id },
      data: {
        className,
        batchId,
        targetExam,
        user: name ? { update: { name } } : undefined,
      },
    });

    return NextResponse.json(student);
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
      return NextResponse.json({ error: 'Missing student id' }, { status: 400 });
    }

    const student = await prisma.student.delete({ where: { id } });
    await prisma.user.delete({ where: { id: student.userId } });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
