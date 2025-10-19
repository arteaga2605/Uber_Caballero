import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function MyBidsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Bids</CardTitle>
                <CardDescription>Track the status of your bids.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">A list of your active and past bids will be here.</p>
            </CardContent>
        </Card>
    );
}
