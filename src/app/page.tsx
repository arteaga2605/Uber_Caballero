import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirige al dashboard por defecto, ya que no hay login.
  redirect('/dashboard');
}
