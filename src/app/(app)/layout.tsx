'use client';
import type { ReactNode } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import type { User as AppUser, UserRole } from '@/lib/types';
import { users } from '@/lib/data';

// Usaremos un usuario cliente por defecto ya que no hay login
const defaultUser = users.find(u => u.role === 'client') as AppUser;

function AppLayoutContent({ user, children }: { user: AppUser, children: ReactNode }) {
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


export default function AppLayout({ children }: { children: ReactNode }) {
    // Por ahora, asumimos que el usuario es el primer cliente de los datos de ejemplo.
    // Puedes cambiar esto a 'admin' o 'driver' para probar otras vistas.
    const user: AppUser | undefined = users.find(u => u.role === 'client');

    if (!user) {
        return <div>Error: No se pudo encontrar un usuario de ejemplo.</div>
    }

    return <AppLayoutContent user={user}>{children}</AppLayoutContent>;
}
