'use client';
import type { UserRole } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, Star, Briefcase, Shield, HardHat, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { User as AppUser } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { redirect } from 'next/navigation';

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
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!user?.uid || !firestore) return null;
        return doc(firestore, 'users', user.uid);
    }, [user?.uid, firestore]);

    const { data: userProfile, isLoading: isProfileLoading } = useDoc<any>(userDocRef);

    if (isUserLoading || (user && isProfileLoading)) {
        return (
             <div className="max-w-4xl mx-auto">
                <Card>
                    <CardHeader className="text-center">
                        <div className="inline-block mx-auto mb-4">
                           <Skeleton className="h-24 w-24 rounded-full" />
                        </div>
                        <Skeleton className="h-8 w-48 mx-auto" />
                        <Skeleton className="h-5 w-32 mx-auto" />
                    </CardHeader>
                    <CardContent>
                        <div className="border-t pt-6 space-y-4">
                            <Skeleton className="h-6 w-full" />
                            <Skeleton className="h-6 w-full" />
                            <Skeleton className="h-6 w-full" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (!user) {
        redirect('/');
        return null;
    }

    if (!userProfile) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Perfil no encontrado</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-muted-foreground py-12">No se pudo cargar la información del usuario.</p>
                </CardContent>
            </Card>
        );
    }
    
    const appUser: AppUser = {
        id: user.uid,
        name: `${userProfile.firstName} ${userProfile.lastName}`,
        email: user.email!,
        avatarUrl: userProfile.avatarUrl || `https://i.pravatar.cc/150?u=${user.uid}`,
        role: userProfile.userType as UserRole,
        rating: userProfile.rating || 0,
        reviews: userProfile.reviews || 0,
    };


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
