import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { prisma } from './prisma';
import type { Role, User as PrismaUser } from '@prisma/client';

export type AuthContext = {
  user: PrismaUser;
  session: Awaited<ReturnType<ReturnType<typeof createServerComponentClient>['auth']['getSession']>>['data']['session'];
};

export async function getServerAuthContext() {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error || !session || !session.user.email) {
    throw new Error('Unauthorized');
  }

  const email = session.user.email;
  const name = (session.user.user_metadata as { full_name?: string })?.full_name || 'Student';

  const user = await prisma.user.upsert({
    where: { email },
    create: {
      id: session.user.id,
      name,
      email,
      role: 'STUDENT',
    },
    update: {
      name,
    },
  });

  return { user, session } as AuthContext;
}

export function authorizeRoles(user: PrismaUser, allowed: Role[]) {
  if (!allowed.includes(user.role)) {
    throw new Error('Forbidden');
  }
}
