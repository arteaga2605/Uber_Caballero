'use client';
import { logout } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useTransition } from 'react';
import { useAuth } from '@/firebase';


export function LogoutButton() {
  const auth = useAuth();
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await auth.signOut();
      await logout(); // Server action to clear any server-side session/cookies
    });
  };


  return (
    <Button
      variant="ghost"
      size="icon"
      className="ml-auto"
      onClick={handleLogout}
      disabled={isPending}
      aria-label="Cerrar sesión"
      title="Cerrar sesión"
    >
      <LogOut className="size-4" />
    </Button>
  );
}
