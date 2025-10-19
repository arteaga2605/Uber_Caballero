import { notFound } from "next/navigation";
import { freights, users, bids } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Weight, Box, MapPin, Calendar, User as UserIcon, DollarSign } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const getInitials = (name: string) => {
    return name.split(" ").map((n) => n[0]).join("");
};


export default function FreightDetailPage({ params }: { params: { id: string } }) {
  const freight = freights.find((f) => f.id === params.id);
  if (!freight) {
    notFound();
  }

  const client = users.find((u) => u.id === freight.clientId);
  const freightBids = bids.filter((b) => b.freightId === freight.id).sort((a,b) => a.amount - b.amount);

  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold">{freight.title}</h1>
            <p className="text-muted-foreground">{freight.description}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Freight Details</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6 sm:grid-cols-2">
                        <InfoItem icon={MapPin} label="Route" value={`${freight.origin} → ${freight.destination}`} />
                        <InfoItem icon={Calendar} label="Pickup Date" value={new Date(freight.pickupDate).toLocaleDateString()} />
                        <InfoItem icon={Truck} label="Type" value={freight.type} />
                        <InfoItem icon={Calendar} label="Delivery Date" value={new Date(freight.deliveryDate).toLocaleDateString()} />
                        <InfoItem icon={Weight} label="Weight" value={`${freight.weight} kg`} />
                        <InfoItem icon={Box} label="Dimensions" value={freight.dimensions} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Bidding</CardTitle>
                        <CardDescription>Review bids or place your own.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-center text-muted-foreground py-12">Bidding, chat, and tracking components will be here.</p>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1 space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Client Information</CardTitle>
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
                                    <p className="text-sm text-muted-foreground">Client</p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Current Bids</CardTitle>
                        <CardDescription>{freightBids.length} bids placed</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {freightBids.map(bid => {
                            const driver = users.find(u => u.id === bid.driverId);
                            return (
                                <div key={bid.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        {driver && (
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={driver.avatarUrl} alt={driver.name} />
                                                <AvatarFallback>{getInitials(driver.name)}</AvatarFallback>
                                            </Avatar>
                                        )}
                                        <div>
                                            <p className="text-sm font-medium">{driver?.name}</p>
                                            <p className="text-xs text-muted-foreground">Rating: {driver?.rating}/5</p>
                                        </div>
                                    </div>
                                    <p className="text-sm font-semibold">${bid.amount}</p>
                                </div>
                            )
                        })}
                        {freightBids.length === 0 && <p className="text-sm text-center text-muted-foreground py-4">No bids yet.</p>}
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
