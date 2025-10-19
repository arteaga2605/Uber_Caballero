import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function NewFreightPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Publicar una Nueva Carga</CardTitle>
                <CardDescription>Completa el formulario para recibir ofertas de nuestra red de conductores.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Un formulario para publicar nuevas cargas estará aquí.</p>
            </CardContent>
        </Card>
    );
}
