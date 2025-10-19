import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function FreightsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Gestionar Cargas</CardTitle>
                <CardDescription>Ver y gestionar todas las cargas de la plataforma.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Una tabla de todas las cargas estará aquí.</p>
            </CardContent>
        </Card>
    );
}
