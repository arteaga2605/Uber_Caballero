import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Truck, Gavel, CheckCircle } from 'lucide-react';
import { freights as allFreights, bids as allBids, users } from '@/lib/data';
import type { User } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

type DriverDashboardProps = {
  user: User;
};

export default function DriverDashboard({ user }: DriverDashboardProps) {
  const availableFreights = allFreights.filter((f) => f.status === 'pending');
  const myBids = allBids.filter(
    (b) => b.driverId === user.id && allFreights.some((f) => f.id === b.freightId && f.status === 'pending')
  );
  const wonFreights = allFreights.filter((f) => f.driverId === user.id && (f.status === 'active' || f.status === 'in-transit'));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">¡Bienvenido, {user.name}!</h1>
        <p className="text-muted-foreground">¿Listo para la carretera? Esto es lo que está disponible.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cargas Disponibles</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{availableFreights.length}</div>
            <p className="text-xs text-muted-foreground">Trabajos en los que puedes ofertar ahora mismo</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ofertas Activas</CardTitle>
            <Gavel className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{myBids.length}</div>
            <p className="text-xs text-muted-foreground">Tus ofertas en cargas pendientes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trabajos Asignados</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{wonFreights.length}</div>
            <p className="text-xs text-muted-foreground">Tus próximos viajes y los que están en curso</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nuevas Cargas Disponibles</CardTitle>
          <CardDescription>Sé el primero en ofertar en estas nuevas oportunidades.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {availableFreights.slice(0, 3).map((freight) => {
                const client = users.find(u => u.id === freight.clientId);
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
                      {client && <p className="text-xs text-muted-foreground">Publicado por: {client.name}</p>}
                    </div>
                  </div>
                  <div className='flex items-center gap-4'>
                    <Badge variant="outline">{freight.weight} kg</Badge>
                    <Link href={`/freight/${freight.id}`} passHref>
                        <Button>Hacer Oferta</Button>
                    </Link>
                  </div>
                </div>
            )})}
            {availableFreights.length === 0 && (
                <p className='text-center text-muted-foreground py-8'>No hay cargas disponibles en este momento. ¡Vuelve pronto!</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
