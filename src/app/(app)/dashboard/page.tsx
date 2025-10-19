import { cookies } from 'next/headers';
import type { UserRole } from '@/lib/types';
import AdminDashboard from '@/components/dashboard/admin-dashboard';
import ClientDashboard from '@/components/dashboard/client-dashboard';
import DriverDashboard from '@/components/dashboard/driver-dashboard';
import { users } from '@/lib/data';

export default function DashboardPage() {
  const role = cookies().get('user-role')?.value as UserRole | undefined;
  const user = users.find((u) => u.role === role);

  if (!user) {
    return <div>Usuario no encontrado</div>;
  }

  switch (role) {
    case 'admin':
      return <AdminDashboard />;
    case 'client':
      return <ClientDashboard user={user} />;
    case 'driver':
      return <DriverDashboard user={user} />;
    default:
      return <div>Rol de usuario inválido</div>;
  }
}
