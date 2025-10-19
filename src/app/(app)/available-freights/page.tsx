import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function AvailableFreightsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Cargas Disponibles</CardTitle>
                <CardDescription>Explora y oferta en los trabajos disponibles.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Las cargas disponibles se listarán aquí.</p>
            </CardContent>
        </Card>
    );
}
