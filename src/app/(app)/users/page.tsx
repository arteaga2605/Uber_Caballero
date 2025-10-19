import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function UsersPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Gestionar Usuarios</CardTitle>
                <CardDescription>Ver y gestionar todos los clientes y conductores.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Aquí se mostrará una tabla con todos los usuarios.</p>
            </CardContent>
        </Card>
    );
}
