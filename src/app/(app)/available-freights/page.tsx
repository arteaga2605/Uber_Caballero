import Link from "next/link";
import { freights as allFreights, users } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Truck, Weight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AvailableFreightsPage() {
    const availableFreights = allFreights.filter((f) => f.status === 'pending');

    return (
        <Card>
            <CardHeader>
                <CardTitle>Cargas Disponibles</CardTitle>
                <CardDescription>Explora y oferta en los trabajos disponibles.</CardDescription>
            </CardHeader>
            <CardContent>
                {availableFreights.length > 0 ? (
                    <div className="space-y-4">
                        {availableFreights.map((freight) => {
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
                                                {freight.origin} → {freight.destination}
                                            </p>
                                            {client && <p className="text-xs text-muted-foreground">Publicado por: {client.name}</p>}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Badge variant="outline" className="flex items-center gap-1.5">
                                            <Weight className="h-3 w-3" />
                                            {freight.weight} kg
                                        </Badge>
                                        <Link href={`/freight/${freight.id}`} passHref>
                                            <Button>Hacer Oferta</Button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-12">
                        <Truck className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium">No hay cargas disponibles</h3>
                        <p className="mt-1 text-sm text-gray-500">Vuelve a consultar más tarde para ver nuevas oportunidades.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}