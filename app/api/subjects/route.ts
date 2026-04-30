import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerAuthContext } from '@/lib/auth';

export async function GET() {
  try {
    await getServerAuthContext();

    const subjects = await prisma.subject.findMany({ orderBy: { name: 'asc' } });
    return NextResponse.json(subjects);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 401 });
  }
}
