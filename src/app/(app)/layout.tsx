import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { users } from '@/lib/data';
import type { User, UserRole } from '@/lib/types';

export default function AppLayout({ children }: { children: ReactNode }) {
  const role = cookies().get('user-role')?.value as UserRole | undefined;

  if (!role) {
    redirect('/');
  }

  const user = users.find((u) => {
    if (role === 'client') return u.email === 'cliente@ejemplo.com'
    if (role === 'driver') return u.email === 'conductor@ejemplo.com'
    return u.role === role
  });

  if (!user) {
    // This case might happen if the cookie is stale or manipulated
    cookies().delete('user-role');
    redirect('/');
  }

  return (
    <SidebarProvider>
      <AppSidebar user={user} />
      <SidebarInset>
        <Header user={user} />
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
