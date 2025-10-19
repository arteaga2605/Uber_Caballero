'use client';
import Link from "next/link";
import { freights as allFreights, bids as allBids, users as allUsers } from "@/lib/data";
import { useUser } from "@/firebase";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Gavel, Check, X, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const getBidStatus = (bidId: string, freight: (typeof allFreights)[0]) => {
    if (freight.status === 'pending') {
        return { text: 'Pendiente', color: 'outline', icon: Clock };
    }
    if (freight.winningBidId === bidId) {
        return { text: 'Ganada', color: 'default', icon: Check };
    }
    return { text: 'No ganada', color: 'destructive', icon: X };
};


export default function MyBidsPage() {
    const { user, isUserLoading } = useUser();

     if (isUserLoading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                </CardContent>
            </Card>
        );
    }

    if (!user) {
        return <p>Por favor, inicia sesión para ver tus ofertas.</p>;
    }

    // TODO: Fetch bids from Firestore where driverId === user.uid
    const myBids = allBids.filter((b) => b.driverId === user.uid).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <Card>
            <CardHeader>
                <CardTitle>Mis Ofertas</CardTitle>
                <CardDescription>Sigue el estado de tus ofertas activas y pasadas.</CardDescription>
            </CardHeader>
            <CardContent>
                {myBids.length > 0 ? (
                    <div className="space-y-4">
                        {myBids.map((bid) => {
                            const freight = allFreights.find((f) => f.id === bid.freightId);
                            if (!freight) return null;
                            const status = getBidStatus(bid.id, freight);
                            return (
                                <div
                                    key={bid.id}
                                    className="flex flex-wrap items-center justify-between gap-4 p-4 border rounded-lg"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="bg-muted p-3 rounded-lg">
                                            <Gavel className="h-6 w-6 text-muted-foreground" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">{freight.title}</p>
                                            <p className="text-sm text-muted-foreground">
                                                Tu oferta: <span className="font-bold">${bid.amount}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                         <Badge variant={status.color as 'default' | 'outline' | 'destructive'} className="capitalize">
                                            <status.icon className="h-3 w-3 mr-1.5"/>
                                            {status.text}
                                         </Badge>
                                        <Link href={`/freight/${freight.id}`} passHref>
                                            <Button variant="outline">Ver Carga</Button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-12">
                        <Gavel className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium">No has hecho ninguna oferta</h3>
                        <p className="mt-1 text-sm text-gray-500">Explora las cargas disponibles y haz tu primera oferta.</p>
                        <Button asChild className="mt-4">
                            <Link href="/available-freights">Ver Cargas Disponibles</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
