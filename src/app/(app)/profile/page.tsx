'use client';
import type { UserRole } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, Star, Briefcase, Shield, HardHat, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { users } from "@/lib/data";
import type { User as AppUser } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(" ").map((n) => n[0]).join("");
};

const roleTranslations: { [key in UserRole]: string } = {
  admin: 'Administrador',
  client: 'Cliente',
  driver: 'Conductor'
};

const RoleIcon = ({ role }: { role: UserRole }) => {
    switch (role) {
        case 'admin':
            return <Shield className="h-5 w-5 text-primary" />;
        case 'client':
            return <Briefcase className="h-5 w-5 text-primary" />;
        case 'driver':
            return <HardHat className="h-5 w-5 text-primary" />;
        default:
            return null;
    }
}

export default function ProfilePage() {
    // Usamos un cliente de ejemplo ya que no hay login.
    const appUser: AppUser | undefined = users.find(u => u.role === 'client');

    if (!appUser) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Perfil no encontrado</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-muted-foreground py-12">No se pudo cargar la información del usuario de ejemplo.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader className="text-center">
                    <div className="inline-block mx-auto mb-4">
                        <Avatar className="h-24 w-24 border-4 border-primary">
                            <AvatarImage src={appUser.avatarUrl} alt={appUser.name} />
                            <AvatarFallback className="text-3xl">{getInitials(appUser.name)}</AvatarFallback>
                        </Avatar>
                    </div>
                    <CardTitle className="text-3xl">{appUser.name}</CardTitle>
                    <CardDescription className="flex items-center justify-center gap-2">
                        <RoleIcon role={appUser.role} />
                        {roleTranslations[appUser.role]}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="border-t pt-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground">Correo Electrónico:</span>
                            <span className="font-medium">{appUser.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Star className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground">Calificación:</span>
                            <div className="flex items-center gap-1">
                               <span className="font-medium">{appUser.rating.toFixed(1)} / 5</span> 
                               <span className="text-sm text-muted-foreground">({appUser.reviews} reseñas)</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                             <Award className="h-5 w-5 text-muted-foreground" />
                             <span className="text-muted-foreground">Estado:</span>
                             <Badge variant="secondary">Verificado</Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
