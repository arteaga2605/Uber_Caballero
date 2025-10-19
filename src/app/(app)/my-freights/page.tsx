'use client';
import Link from "next/link";
import { freights as allFreights, users as allUsers } from "@/lib/data";
import { useUser } from "@/firebase";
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
    const { user, isUserLoading } = useUser();

    if (isUserLoading) {
        return <p>Cargando...</p>;
    }

    if (!user) {
        return <p>Por favor, inicia sesión para ver tus cargas.</p>;
    }

    // TODO: Fetch from Firestore. Using mock data for now.
    // Find the app user from mock data based on email
    const appUser = allUsers.find(u => u.email === user.email);
    const clientFreights = appUser ? allFreights.filter((f) => f.clientId === appUser.id) : [];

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
                    <p className="text-center text-muted-foreground py-12">Aún no has publicado ninguna carga.</p>
                )}
            </CardContent>
        </Card>
    );
}
