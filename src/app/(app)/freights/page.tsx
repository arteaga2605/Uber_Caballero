

import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { freights as allFreights, bids as allBids, users } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DollarSign, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusColors: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    pending: 'outline',
    active: 'default',
    'in-transit': 'default',
    completed: 'secondary',
    cancelled: 'destructive'
};

const statusTranslations: { [key: string]: string } = {
    pending: 'Pendiente',
    active: 'Activo',
    'in-transit': 'En Tránsito',
    completed: 'Completado',
    cancelled: 'Cancelado'
};

const getInitials = (name: string) => {
    return name.split(" ").map((n) => n[0]).join("");
};

const roleTranslations: { [key: string]: string } = {
  admin: 'Administrador',
  client: 'Cliente',
  driver: 'Conductor'
};

const roleColors: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    admin: 'destructive',
    client: 'secondary',
    driver: 'outline'
};


export default function FreightsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Configuración de Comisiones</CardTitle>
                    <CardDescription>Establece el porcentaje de ganancia que la aplicación obtendrá por cada transporte completado.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 max-w-sm">
                        <Input type="number" placeholder="10" defaultValue="10" />
                         <span className="text-muted-foreground">%</span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button><DollarSign className="mr-2 h-4 w-4" /> Guardar Comisión</Button>
                </CardFooter>
            </Card>

            <Tabs defaultValue="freights">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="freights">Cargas</TabsTrigger>
                    <TabsTrigger value="bids">Ofertas</TabsTrigger>
                    <TabsTrigger value="users">Usuarios</TabsTrigger>
                </TabsList>
                <TabsContent value="freights">
                    <Card>
                        <CardHeader>
                            <CardTitle>Todas las Cargas</CardTitle>
                            <CardDescription>Visualiza y gestiona todas las cargas en la plataforma.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Título</TableHead>
                                        <TableHead>Ruta</TableHead>
                                        <TableHead>Cliente</TableHead>
                                        <TableHead>Conductor</TableHead>
                                        <TableHead>Estado</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {allFreights.map((freight) => {
                                        const client = users.find(u => u.id === freight.clientId);
                                        const driver = users.find(u => u.id === freight.driverId);
                                        return (
                                            <TableRow key={freight.id}>
                                                <TableCell className="font-medium">{freight.title}</TableCell>
                                                <TableCell>{freight.origin} → {freight.destination}</TableCell>
                                                <TableCell>{client?.name}</TableCell>
                                                <TableCell>{driver?.name || 'No asignado'}</TableCell>
                                                <TableCell>
                                                    <Badge variant={statusColors[freight.status]} className="capitalize">
                                                        {statusTranslations[freight.status]}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        )
                                    })}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="bids">
                    <Card>
                        <CardHeader>
                            <CardTitle>Todas las Ofertas</CardTitle>
                            <CardDescription>Revisa todas las ofertas realizadas por los conductores.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Carga</TableHead>
                                        <TableHead>Conductor</TableHead>
                                        <TableHead>Monto</TableHead>
                                        <TableHead>Fecha</TableHead>
                                        <TableHead>Estado</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {allBids.map((bid) => {
                                        const freight = allFreights.find(f => f.id === bid.freightId);
                                        const driver = users.find(u => u.id === bid.driverId);
                                        const isWinning = freight?.winningBidId === bid.id;
                                        return (
                                            <TableRow key={bid.id}>
                                                <TableCell className="font-medium">{freight?.title}</TableCell>
                                                <TableCell>{driver?.name}</TableCell>
                                                <TableCell>${bid.amount}</TableCell>
                                                <TableCell>{new Date(bid.timestamp).toLocaleDateString()}</TableCell>
                                                <TableCell>
                                                    {isWinning ? (
                                                        <Badge>Ganadora</Badge>
                                                    ) : freight?.status === 'pending' ? (
                                                        <Badge variant="outline">Pendiente</Badge>
                                                    ) : (
                                                        <Badge variant="secondary">No Ganadora</Badge>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        )
                                    })}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="users">
                   <Card>
                        <CardHeader>
                            <CardTitle>Gestionar Usuarios</CardTitle>
                            <CardDescription>Ver y gestionar todos los clientes y conductores.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Usuario</TableHead>
                                        <TableHead>Rol</TableHead>
                                        <TableHead className="hidden md:table-cell">Email</TableHead>
                                        <TableHead className="hidden md:table-cell">Rating</TableHead>
                                        <TableHead>
                                            <span className="sr-only">Acciones</span>
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="h-9 w-9">
                                                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                                                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                                    </Avatar>
                                                    <span className="font-medium">{user.name}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={roleColors[user.role]} className="capitalize">
                                                    {roleTranslations[user.role]}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="hidden md:table-cell">{user.email}</TableCell>
                                            <TableCell className="hidden md:table-cell">{user.rating}/5 ({user.reviews} reseñas)</TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                            <span className="sr-only">Toggle menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                                                        <DropdownMenuItem>Activar</DropdownMenuItem>
                                                        <DropdownMenuItem>Sancionar</DropdownMenuItem>
                                                        <DropdownMenuItem>Deshabilitar</DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem className="text-destructive">Eliminar</DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}