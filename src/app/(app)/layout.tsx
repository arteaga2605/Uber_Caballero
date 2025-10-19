'use client';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { useUser } from '@/firebase';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { users } from '@/lib/data';
import type { User as AppUser, UserRole } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function AuthGuard({ children }: { children: ReactNode }) {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <Skeleton className="h-full w-full" />
        </div>
    );
  }

  if (!user) {
    redirect('/');
  }
  
  // TODO: Get user profile from Firestore instead of mock data
  // For now, we'll try to find the user in the mock data by email or assume a role
  const appUser = users.find((u) => u.email === user.email) || 
                  (user.email === 'admin@ejemplo.com' ? users.find(u => u.role === 'admin') :
                   user.email === 'cliente@ejemplo.com' ? users.find(u => u.role === 'client') :
                   users.find(u => u.role === 'driver'));


  if (!appUser) {
    // This could happen if the user exists in Firebase Auth but not in our user data
    // We can create a default profile or redirect
    console.warn("User authenticated but no profile found in data.ts. Defaulting to a client profile.");
     const defaultUser: AppUser = {
      id: user.uid,
      name: user.email || "Nuevo Usuario",
      email: user.email!,
      avatarUrl: '',
      role: 'client',
      rating: 0,
      reviews: 0,
    };
    return <AppLayoutContent user={defaultUser}>{children}</AppLayoutContent>;
  }

  return <AppLayoutContent user={appUser}>{children}</AppLayoutContent>;
}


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
    return <AuthGuard>{children}</AuthGuard>;
}
