import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  Truck,
  Users,
  Settings,
  PlusCircle,
  Package,
  Gavel,
  Shield,
  Briefcase,
  HardHat,
  List,
} from 'lucide-react';
import type { User } from '@/lib/types';
import { LogoutButton } from './logout-button';

type AppSidebarProps = {
  user: User;
};

const getInitials = (name: string) => {
  if (!name) return '';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('');
};

const navItems = {
  admin: [
    { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
    { href: '/users', label: 'Usuarios', icon: Users },
    { href: '/freights', label: 'Cargas', icon: Truck },
    { href: '/settings', label: 'Configuración', icon: Settings },
  ],
  client: [
    { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
    { href: '/freight/new', label: 'Publicar Carga', icon: PlusCircle },
    { href: '/my-freights', label: 'Mis Cargas', icon: Package },
    { href: '/profile', label: 'Perfil', icon: Users },
  ],
  driver: [
    { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
    { href: '/available-freights', label: 'Cargas Disponibles', icon: List },
    { href: '/my-bids', label: 'Mis Ofertas', icon: Gavel },
    { href: '/profile', label: 'Perfil', icon: Users },
  ],
};

const roleTranslations: { [key: string]: string } = {
  admin: 'Administrador',
  client: 'Cliente',
  driver: 'Conductor'
};


export function AppSidebar({ user }: AppSidebarProps) {
  const items = navItems[user.role] || [];

  const RoleIcon = {
    admin: Shield,
    client: Briefcase,
    driver: HardHat,
  }[user.role];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Truck className="size-6 text-primary" />
          <h1 className="text-xl font-bold">FreightLink</h1>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {items.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton asChild tooltip={item.label}>
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
        <div className="flex items-center gap-3">
          <Avatar className="size-8">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="truncate font-semibold">{user.name}</span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {RoleIcon && <RoleIcon className="size-3" />}
              <span className="capitalize">{roleTranslations[user.role]}</span>
            </div>
          </div>
          <LogoutButton />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
