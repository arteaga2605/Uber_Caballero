
'use client';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Briefcase, HardHat, Truck } from 'lucide-react';
import type { UserRole } from '@/lib/types';

export default function RoleSelectionPage() {
  const router = useRouter();

  const handleRoleSelection = (role: UserRole) => {
    // Guardamos el rol seleccionado en el almacenamiento local del navegador
    if (typeof window !== 'undefined') {
      localStorage.setItem('userRole', role);
      router.push('/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 flex items-center gap-3 text-2xl font-bold">
        <Truck className="h-8 w-8 text-primary" />
        <span>FreightLink</span>
      </div>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Bienvenido</CardTitle>
          <CardDescription>Selecciona cómo quieres entrar a la aplicación.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            className="w-full justify-start h-14 text-base"
            onClick={() => handleRoleSelection('admin')}
          >
            <Shield className="mr-4 h-6 w-6" />
            Entrar como Administrador
          </Button>
          <Button
            variant="secondary"
            className="w-full justify-start h-14 text-base"
            onClick={() => handleRoleSelection('client')}
          >
            <Briefcase className="mr-4 h-6 w-6" />
            Entrar como Cliente
          </Button>
          <Button
            variant="secondary"
            className="w-full justify-start h-14 text-base"
            onClick={() => handleRoleSelection('driver')}
          >
            <HardHat className="mr-4 h-6 w-6" />
            Entrar como Conductor
          </Button>
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground text-center w-full">Esto es una simulación. No se requiere contraseña.</p>
        </CardFooter>
      </Card>
    </div>
  );
}
