import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { PlusCircle, Truck, Clock, CheckCircle } from 'lucide-react';
import { freights as allFreights, users } from '@/lib/data';
import type { User } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

type ClientDashboardProps = {
  user: User;
};

const statusColors: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    pending: 'outline',
    active: 'default',
    'in-transit': 'default',
    completed: 'secondary',
    cancelled: 'destructive'
};

const statusTranslations: { [key: string]: string } = {
    pending: 'pendiente',
    active: 'activo',
    'in-transit': 'en tránsito',
    completed: 'completado',
    cancelled: 'cancelado'
};

export default function ClientDashboard({ user }: ClientDashboardProps) {
  const clientFreights = allFreights.filter((f) => f.clientId === user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">¡Bienvenido, {user.name}!</h1>
          <p className="text-muted-foreground">Aquí tienes un resumen de tu actividad de carga.</p>
        </div>
        <Link href="/freight/new" passHref>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Publicar Nueva Carga
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cargas Activas</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {clientFreights.filter((f) => f.status === 'in-transit' || f.status === 'active').length}
            </div>
            <p className="text-xs text-muted-foreground">Envíos actualmente en curso</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ofertas Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {clientFreights.filter((f) => f.status === 'pending').length}
            </div>
            <p className="text-xs text-muted-foreground">Esperando selección de conductor</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Viajes Completados</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {clientFreights.filter((f) => f.status === 'completed').length}
            </div>
            <p className="text-xs text-muted-foreground">Envíos entregados con éxito</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tus Cargas</CardTitle>
          <CardDescription>Una lista de tus publicaciones de carga recientes.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {clientFreights.map((freight) => {
              const driver = users.find((u) => u.id === freight.driverId);
              return (
                <div
                  key={freight.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-muted p-3 rounded-lg">
                      <Truck className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold">{freight.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {freight.origin} a {freight.destination}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                       <Badge variant={statusColors[freight.status]} className="capitalize">{statusTranslations[freight.status]}</Badge>
                       {driver && <p className="text-sm text-muted-foreground mt-1">Conductor: {driver.name}</p>}
                    </div>
                    <Link href={`/freight/${freight.id}`} passHref>
                      <Button variant="outline">Ver</Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
