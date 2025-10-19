import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function FreightsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Freights</CardTitle>
                <CardDescription>View and manage all freights on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">A table of all freights will be here.</p>
            </CardContent>
        </Card>
    );
}
