'use client'
import type { UserRole } from '@/lib/types';
import AdminDashboard from '@/components/dashboard/admin-dashboard';
import ClientDashboard from '@/components/dashboard/client-dashboard';
import DriverDashboard from '@/components/dashboard/driver-dashboard';
import { users } from '@/lib/data';
import type { User as AppUser } from '@/lib/types';

export default function DashboardPage() {
  // Simularemos el rol del usuario. Cambia 'client' por 'admin' o 'driver' para probar.
  const userRole: UserRole = 'client'; 
  
  const appUser: AppUser | undefined = users.find(u => u.role === userRole);

  if (!appUser) {
    return <div>Error: Usuario de ejemplo no encontrado.</div>
  }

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
