import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function AvailableFreightsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Available Freights</CardTitle>
                <CardDescription>Browse and bid on available jobs.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">Available freights will be listed here.</p>
            </CardContent>
        </Card>
    );
}
