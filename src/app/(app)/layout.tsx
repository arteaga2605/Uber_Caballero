
'use client';
import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import type { User as AppUser, UserRole } from '@/lib/types';
import { users } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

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

function LoadingSkeleton() {
    return (
        <div className="flex h-screen w-full">
            <Skeleton className="hidden md:block w-64 h-full" />
            <div className="flex-1 flex flex-col">
                <Skeleton className="h-16 w-full" />
                <div className="flex-1 p-8">
                    <Skeleton className="w-1/3 h-8 mb-4" />
                    <Skeleton className="w-full h-32" />
                </div>
            </div>
        </div>
    )
}

export default function AppLayout({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AppUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Leemos el rol del usuario desde el almacenamiento local
        const savedRole = localStorage.getItem('userRole') as UserRole | null;
        
        // Usamos 'client' como rol por defecto si no hay nada guardado
        const roleToFind: UserRole = savedRole || 'client';
        
        const foundUser = users.find(u => u.role === roleToFind);
        
        if (foundUser) {
            setUser(foundUser);
        } else {
            // Si no se encuentra un usuario para el rol, usamos el cliente por defecto
            setUser(users.find(u => u.role === 'client')!);
        }
        setIsLoading(false);
    }, []);

    if (isLoading) {
        return <LoadingSkeleton />;
    }

    if (!user) {
        return <div>Error: No se pudo encontrar un usuario de ejemplo. Revisa 'src/lib/data.ts'.</div>
    }

    return <AppLayoutContent user={user}>{children}</AppLayoutContent>;
}
