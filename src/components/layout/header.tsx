import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';
import type { User } from '@/lib/types';
import { UserNav } from './user-nav';

type HeaderProps = {
  user: User;
};

export function Header({ user }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex-1" />
      <Button variant="ghost" size="icon" aria-label="Notificaciones">
        <Bell className="h-5 w-5" />
      </Button>
      <UserNav user={user} />
    </header>
  );
}
