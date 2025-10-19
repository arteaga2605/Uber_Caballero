'use client';
import { logout } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useTransition } from 'react';
import { useSidebar } from '@/components/ui/sidebar';

export function LogoutButton() {
  const [isPending, startTransition] = useTransition();
  const { state } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="ml-auto"
      onClick={() => startTransition(() => logout())}
      disabled={isPending}
      aria-label="Cerrar sesión"
      title="Cerrar sesión"
    >
      <LogOut className="size-4" />
    </Button>
  );
}
