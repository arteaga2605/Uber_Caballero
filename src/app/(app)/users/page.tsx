import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function UsersPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Users</CardTitle>
                <CardDescription>View and manage all clients and drivers.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground py-12">A table of all users will be here.</p>
            </CardContent>
        </Card>
    );
}
