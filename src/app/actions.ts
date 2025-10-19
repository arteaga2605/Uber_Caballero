'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function logout() {
  // Note: Firebase client SDK handles sign-out locally.
  // This server action is for any server-side cleanup, like clearing cookies.
  // We'll keep the cookie logic for now as a fallback/example,
  // but primary auth state will be from Firebase.
  cookies().delete('user-role');
  redirect('/');
}
