'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { login } from '@/app/actions';
import type { UserRole } from '@/lib/types';
import { User, Shield, HardHat } from 'lucide-react';

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  const [isLoading, setIsLoading] = React.useState<UserRole | null>(null);

  const handleLogin = async (role: UserRole) => {
    setIsLoading(role);
    try {
      await login(role);
    } catch (error) {
      // Handle login error, e.g., show a toast
      console.error('Login failed', error);
      setIsLoading(null);
    }
  };

  const isAnyLoading = isLoading !== null;

  return (
    <div className={cn('grid gap-4', className)} {...props}>
      <Button
        variant="outline"
        type="button"
        disabled={isAnyLoading}
        onClick={() => handleLogin('client')}
      >
        <User className="mr-2 h-4 w-4" />
        {isLoading === 'client' ? 'Redirigiendo...' : 'Continuar como Cliente'}
      </Button>
      <Button
        variant="outline"
        type="button"
        disabled={isAnyLoading}
        onClick={() => handleLogin('driver')}
      >
        <HardHat className="mr-2 h-4 w-4" />
        {isLoading === 'driver' ? 'Redirigiendo...' : 'Continuar como Conductor'}
      </Button>
      <Button
        variant="outline"
        type="button"
        disabled={isAnyLoading}
        onClick={() => handleLogin('admin')}
      >
        <Shield className="mr-2 h-4 w-4" />
        {isLoading === 'admin' ? 'Redirigiendo...' : 'Continuar como Administrador'}
      </Button>
    </div>
  );
}
