import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { FreightForm } from "@/components/freight/freight-form";

export default function NewFreightPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Publicar una Nueva Carga</CardTitle>
                <CardDescription>Completa el formulario para recibir ofertas de nuestra red de conductores.</CardDescription>
            </CardHeader>
            <CardContent>
                <FreightForm />
            </CardContent>
        </Card>
    );
}
