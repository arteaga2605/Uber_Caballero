'use server';

import { redirect } from 'next/navigation';

export async function logout() {
  // Como no hay un sistema de sesión real, solo redirigimos.
  redirect('/');
}
