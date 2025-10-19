'use client';
import type { ReactNode } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import type { User as AppUser } from '@/lib/types';
import { users } from '@/lib/data';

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
    // =======================================================================
    // == PARA CAMBIAR DE ROL, MODIFICA LA SIGUIENTE LÍNEA ==
    // =======================================================================
    // Cambia el valor de 'userRole' a:
    // - 'admin' para entrar como Administrador.
    // - 'driver' para entrar como Conductor.
    // - 'client' para entrar como Cliente.
    const userRole = 'client'; 
    // =======================================================================

    const user: AppUser | undefined = users.find(u => u.role === userRole);

    if (!user) {
        return <div>Error: No se pudo encontrar un usuario de ejemplo para el rol '{userRole}'. Revisa 'src/lib/data.ts'.</div>
    }

    return <AppLayoutContent user={user}>{children}</AppLayoutContent>;
}
