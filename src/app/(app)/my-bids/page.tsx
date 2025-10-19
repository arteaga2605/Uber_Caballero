import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function MyBidsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Mis Ofertas</CardTitle>
                <CardDescription>Sigue el estado de tus ofertas.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Aquí se mostrará una lista de tus ofertas activas y pasadas.</p>
            </CardContent>
        </Card>
    );
}
