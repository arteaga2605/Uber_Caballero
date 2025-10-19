'use client';
import { logout } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useTransition } from 'react';

export function LogoutButton() {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await logout(); // Server action para redirigir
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
