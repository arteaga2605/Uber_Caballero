import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function NewFreightPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Post a New Freight</CardTitle>
                <CardDescription>Fill out the form below to get bids from our network of drivers.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">A form to post new freight will be here.</p>
            </CardContent>
        </Card>
    );
}
