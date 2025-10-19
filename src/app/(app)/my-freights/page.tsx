import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function MyFreightsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Mis Cargas</CardTitle>
                <CardDescription>Gestiona todas tus publicaciones de cargas.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Aquí se mostrará una lista de todas tus cargas.</p>
            </CardContent>
        </Card>
    );
}
