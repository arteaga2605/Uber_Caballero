import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function MyFreightsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Freights</CardTitle>
                <CardDescription>Manage all your freight postings.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">A list of all your freights will be here.</p>
            </CardContent>
        </Card>
    );
}
