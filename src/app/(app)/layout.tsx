'use client';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc, getFirestore } from 'firebase/firestore';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import type { User as AppUser, UserRole } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function AuthGuard({ children }: { children: ReactNode }) {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<any>(userDocRef);


  if (isUserLoading || (user && isProfileLoading)) {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
             <div className="flex h-screen w-full">
                <Skeleton className="h-full w-64" />
                <div className="flex-1 flex flex-col">
                    <Skeleton className="h-16 w-full" />
                    <div className="flex-1 p-8">
                        <Skeleton className="h-full w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
  }

  if (!user) {
    redirect('/');
  }
  
  if (!userProfile) {
    // This can happen if the user is authenticated but their profile document doesn't exist yet
    // or failed to load. We can show a loading/error state or redirect.
    console.error("Error: User authenticated but profile not found in Firestore.");
    // You could redirect to a profile creation page or show an error.
     return (
        <div className="flex h-screen w-screen items-center justify-center">
            <div>
                <p>No se pudo cargar tu perfil. Intenta recargar la página.</p>
            </div>
        </div>
    );
  }

  // Adapt Firestore data to AppUser type
  const appUser: AppUser = {
      id: user.uid,
      name: `${userProfile.firstName} ${userProfile.lastName}`,
      email: user.email!,
      avatarUrl: userProfile.avatarUrl || `https://i.pravatar.cc/150?u=${user.uid}`,
      role: userProfile.userType as UserRole,
      rating: userProfile.rating || 0,
      reviews: userProfile.reviews || 0,
  };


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
