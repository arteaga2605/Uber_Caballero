import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function ProfilePage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Mi Perfil</CardTitle>
                <CardDescription>Ve y edita la información de tu perfil.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">La información de tu perfil se mostrará aquí.</p>
            </CardContent>
        </Card>
    );
}
