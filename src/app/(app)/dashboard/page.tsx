'use client'
import type { UserRole } from '@/lib/types';
import AdminDashboard from '@/components/dashboard/admin-dashboard';
import ClientDashboard from '@/components/dashboard/client-dashboard';
import DriverDashboard from '@/components/dashboard/driver-dashboard';
import { users } from '@/lib/data';
import { useUser } from '@/firebase';
import { redirect } from 'next/navigation';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return <div>Cargando...</div>;
  }

  if (!user) {
    redirect('/');
  }

  // TODO: Replace with user profile from Firestore
  const appUser = users.find((u) => u.email === user.email);
  
  // This is a temporary fallback for newly registered users not in `data.ts`
  if (!appUser) {
      if (user.email?.includes('cliente')) return <ClientDashboard user={{id: user.uid, name: user.email!, email: user.email!, avatarUrl: '', role: 'client', rating: 0, reviews: 0}} />;
      if (user.email?.includes('conductor')) return <DriverDashboard user={{id: user.uid, name: user.email!, email: user.email!, avatarUrl: '', role: 'driver', rating: 0, reviews: 0}} />;
      if (user.email?.includes('admin')) return <AdminDashboard />;
       return <ClientDashboard user={{id: user.uid, name: user.email!, email: user.email!, avatarUrl: '', role: 'client', rating: 0, reviews: 0}} />;
  }

  switch (appUser.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'client':
      return <ClientDashboard user={appUser} />;
    case 'driver':
      return <DriverDashboard user={appUser} />;
    default:
      // Fallback for any other case
      return <ClientDashboard user={appUser} />;
  }
}
