'use client'
import type { UserRole } from '@/lib/types';
import AdminDashboard from '@/components/dashboard/admin-dashboard';
import ClientDashboard from '@/components/dashboard/client-dashboard';
import DriverDashboard from '@/components/dashboard/driver-dashboard';
import { useUser, useDoc, useMemoFirebase } from '@/firebase';
import { redirect } from 'next/navigation';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import type { User as AppUser } from '@/lib/types';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user?.uid || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user?.uid, firestore]);
  
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<any>(userDocRef);

  if (isUserLoading || (user && isProfileLoading)) {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <Skeleton className="h-9 w-64" />
                <Skeleton className="h-10 w-48" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
            </div>
            <Skeleton className="h-96 w-full" />
        </div>
    );
  }

  if (!user) {
    // This case should be handled by the layout, but as a fallback:
    redirect('/');
    return null;
  }

  if (!userProfile) {
    return <div>Error: Perfil de usuario no encontrado. Por favor, intenta iniciar sesión de nuevo.</div>
  }

  const appUser: AppUser = {
      id: user.uid,
      name: `${userProfile.firstName} ${userProfile.lastName}`,
      email: user.email!,
      avatarUrl: userProfile.avatarUrl || `https://i.pravatar.cc/150?u=${user.uid}`,
      role: userProfile.userType as UserRole,
      rating: userProfile.rating || 0,
      reviews: userProfile.reviews || 0,
  };


  switch (appUser.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'client':
      return <ClientDashboard user={appUser} />;
    case 'driver':
      return <DriverDashboard user={appUser} />;
    default:
      return <div>Rol de usuario no reconocido. Contacta a soporte.</div>;
  }
}
