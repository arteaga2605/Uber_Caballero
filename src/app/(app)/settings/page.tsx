import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function SettingsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Configuración</CardTitle>
                <CardDescription>Gestiona tu cuenta y la configuración de la plataforma.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">La configuración de la cuenta y la aplicación estará aquí. Los administradores podrán establecer las tasas de comisión.</p>
            </CardContent>
        </Card>
    );
}
