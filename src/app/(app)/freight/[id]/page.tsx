import { notFound } from "next/navigation";
import Image from "next/image";
import { freights, users, bids, messages } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Weight, Box, MapPin, Calendar, Check, Send, CircleDot, User as UserIcon, DollarSign } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const getInitials = (name: string) => {
    return name.split(" ").map((n) => n[0]).join("");
};


export default function FreightDetailPage({ params }: { params: { id: string } }) {
  const freight = freights.find((f) => f.id === params.id);
  if (!freight) {
    notFound();
  }

  const client = users.find((u) => u.id === freight.clientId);
  const driver = users.find((u) => u.id === freight.driverId);
  const freightBids = bids.filter((b) => b.freightId === freight.id).sort((a,b) => a.amount - b.amount);
  const freightMessages = messages.filter((m) => m.freightId === freight.id);
  const mapImage = PlaceHolderImages.find(p => p.id === 'tracking-map')?.imageUrl;

  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold">{freight.title}</h1>
            <p className="text-muted-foreground">{freight.description}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
                
                {freight.status === 'in-transit' && mapImage && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Seguimiento en Vivo</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="relative aspect-video w-full">
                             <Image 
                                src={mapImage}
                                alt="Mapa de seguimiento"
                                fill
                                className="rounded-lg object-cover"
                                data-ai-hint="map city"
                             />
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <div className="relative flex h-8 w-8 items-center justify-center">
                                    <div className="absolute h-full w-full animate-ping rounded-full bg-primary opacity-75"></div>
                                    <Truck className="relative h-5 w-5 text-primary-foreground" />
                                </div>
                             </div>
                           </div>
                           <div className="mt-4 flex justify-between items-center text-sm">
                               <div className="flex items-center gap-2">
                                   <CircleDot className="h-4 w-4 text-primary" />
                                   <span>{freight.origin}</span>
                               </div>
                               <div className="flex-1 px-4"><Separator /></div>
                               <div className="flex items-center gap-2">
                                   <MapPin className="h-4 w-4 text-destructive" />
                                   <span>{freight.destination}</span>
                               </div>
                           </div>
                        </CardContent>
                    </Card>
                )}
                
                <Card>
                    <CardHeader>
                        <CardTitle>Detalles de la Carga</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6 sm:grid-cols-2">
                        <InfoItem icon={MapPin} label="Ruta" value={`${freight.origin} → ${freight.destination}`} />
                        <InfoItem icon={Calendar} label="Fecha de Recogida" value={new Date(freight.pickupDate).toLocaleDateString()} />
                        <InfoItem icon={Truck} label="Tipo" value={freight.type} />
                        <InfoItem icon={Calendar} label="Fecha de Entrega" value={new Date(freight.deliveryDate).toLocaleDateString()} />
                        <InfoItem icon={Weight} label="Peso" value={`${freight.weight} kg`} />
                        <InfoItem icon={Box} label="Dimensiones" value={freight.dimensions} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Comunicación</CardTitle>
                        <CardDescription>Chatea con las partes involucradas.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {freightMessages.map(message => {
                                const sender = users.find(u => u.id === message.senderId);
                                const isOwnMessage = sender?.role === 'client'; // Asumimos que el usuario actual es el cliente
                                return (
                                    <div key={message.id} className={`flex items-end gap-2 ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                                        {!isOwnMessage && sender && (
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={sender.avatarUrl} alt={sender.name} />
                                                <AvatarFallback>{getInitials(sender.name)}</AvatarFallback>
                                            </Avatar>
                                        )}
                                        <div className={`max-w-xs rounded-lg px-4 py-2 ${isOwnMessage ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                            <p className="text-sm">{message.content}</p>
                                            <p className={`text-xs opacity-75 mt-1 ${isOwnMessage ? 'text-right' : 'text-left'}`}>{new Date(message.timestamp).toLocaleTimeString()}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Input placeholder="Escribe un mensaje..." />
                            <Button><Send className="h-4 w-4" /></Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Información del Cliente</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {client && (
                             <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={client.avatarUrl} alt={client.name} />
                                    <AvatarFallback>{getInitials(client.name)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{client.name}</p>
                                    <p className="text-sm text-muted-foreground">Cliente</p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {driver && (
                     <Card>
                        <CardHeader>
                            <CardTitle>Conductor Asignado</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={driver.avatarUrl} alt={driver.name} />
                                    <AvatarFallback>{getInitials(driver.name)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{driver.name}</p>
                                    <p className="text-sm text-muted-foreground">Calificación: {driver.rating}/5</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                <Card>
                    <CardHeader>
                        <CardTitle>Ofertas</CardTitle>
                        <CardDescription>{freightBids.length} ofertas realizadas</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {freightBids.map(bid => {
                            const bidDriver = users.find(u => u.id === bid.driverId);
                            const isWinningBid = freight.winningBidId === bid.id;
                            return (
                                <div key={bid.id} className={`p-3 rounded-lg ${isWinningBid ? 'bg-green-100 dark:bg-green-900 border border-green-300' : 'border'}`}>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            {bidDriver && (
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage src={bidDriver.avatarUrl} alt={bidDriver.name} />
                                                    <AvatarFallback>{getInitials(bidDriver.name)}</AvatarFallback>
                                                </Avatar>
                                            )}
                                            <div>
                                                <p className="text-sm font-medium">{bidDriver?.name}</p>
                                                <p className="text-xs text-muted-foreground">Calificación: {bidDriver?.rating}/5</p>
                                            </div>
                                        </div>
                                        <p className="text-sm font-semibold">${bid.amount}</p>
                                    </div>
                                    {freight.status === 'pending' && (
                                        <Button size="sm" className="w-full mt-3">
                                            <Check className="h-4 w-4 mr-2" /> Aceptar Oferta
                                        </Button>
                                    )}
                                     {isWinningBid && (
                                        <Badge variant="secondary" className="mt-2 w-full justify-center">Oferta Ganadora</Badge>
                                     )}
                                </div>
                            )
                        })}
                        {freightBids.length === 0 && <p className="text-sm text-center text-muted-foreground py-4">Aún no hay ofertas.</p>}
                        
                        {freight.status === 'pending' && (
                            <>
                                <Separator className="my-4" />
                                <p className="text-sm font-semibold mb-2">Haz tu oferta</p>
                                <div className="flex gap-2">
                                    <Input type="number" placeholder="Tu monto" className="flex-1" />
                                    <Button>Ofertar</Button>
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}

function InfoItem({icon: Icon, label, value}: {icon: React.ElementType, label: string, value: string}){
    return (
        <div className="flex items-start gap-4">
            <Icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-medium">{value}</p>
            </div>
        </div>
    )
}
