'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { UserRole } from '@/lib/types';

export async function login(role: UserRole) {
  cookies().set('user-role', role, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
  redirect('/dashboard');
}

export async function logout() {
  cookies().delete('user-role');
  redirect('/');
}
