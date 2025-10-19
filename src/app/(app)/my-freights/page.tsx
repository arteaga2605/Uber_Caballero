'use client';
import Link from "next/link";
import { freights as allFreights, users as allUsers } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

export default function MyFreightsPage() {
    // Usamos un cliente de ejemplo ya que no hay login.
    const clientUser = allUsers.find(u => u.role === 'client');

    if (!clientUser) {
        return <p>Usuario cliente de ejemplo no encontrado.</p>;
    }

    const clientFreights = allFreights.filter((f) => f.clientId === clientUser.id);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Mis Cargas</CardTitle>
                <CardDescription>Gestiona todas tus publicaciones de cargas.</CardDescription>
            </CardHeader>
            <CardContent>
                {clientFreights.length > 0 ? (
                    <div className="space-y-4">
                        {clientFreights.map((freight) => {
                            const driver = allUsers.find((u) => u.id === freight.driverId);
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
                                            <Button variant="outline">Ver Detalles</Button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                     <div className="text-center text-muted-foreground py-12">
                        <Truck className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium">Aún no has publicado ninguna carga</h3>
                        <p className="mt-1 text-sm text-gray-500">Publica tu primera carga para empezar a recibir ofertas.</p>
                        <Button asChild className="mt-4">
                            <Link href="/freight/new">Publicar Nueva Carga</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
