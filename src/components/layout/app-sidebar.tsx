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
  return name
    .split(' ')
    .map((n) => n[0])
    .join('');
};

const navItems = {
  admin: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/users', label: 'Users', icon: Users },
    { href: '/freights', label: 'Freights', icon: Truck },
    { href: '/settings', label: 'Settings', icon: Settings },
  ],
  client: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/freight/new', label: 'Post Freight', icon: PlusCircle },
    { href: '/my-freights', label: 'My Freights', icon: Package },
    { href: '/profile', label: 'Profile', icon: Users },
  ],
  driver: [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/available-freights', label: 'Available Freights', icon: List },
    { href: '/my-bids', label: 'My Bids', icon: Gavel },
    { href: '/profile', label: 'Profile', icon: Users },
  ],
};

export function AppSidebar({ user }: AppSidebarProps) {
  const items = navItems[user.role];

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
            <Link href={item.href} legacyBehavior passHref>
              <SidebarMenuButton tooltip={item.label}>
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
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
              <RoleIcon className="size-3" />
              <span className="capitalize">{user.role}</span>
            </div>
          </div>
          <LogoutButton />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
