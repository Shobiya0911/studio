import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, Info, Bell, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type NotificationType = 'critical' | 'warning' | 'info' | 'success';

const notifications: {id: number; type: NotificationType; title: string; message: string; time: string}[] = [
    { id: 1, type: 'critical', title: 'Temperature Alert: Tank 2', message: 'Temperature has risen to -180°C. Immediate action required.', time: '2 mins ago' },
    { id: 2, type: 'warning', title: 'Low Inventory: Alpha-Boar 7', message: 'Inventory below 100 doses. Consider reordering.', time: '1 hour ago' },
    { id: 3, type: 'info', title: 'Shipment Delivered', message: 'Shipment to Green Valley Farms has been confirmed as delivered.', time: '3 hours ago' },
    { id: 4, type: 'info', title: 'Maintenance Due', message: 'Scheduled maintenance for Freezer B is due tomorrow.', time: '1 day ago' },
    { id: 5, type: 'success', title: 'Quality Assessment Complete', message: 'AI assessment for DOSE-005 is complete. View results in storage management.', time: '2 days ago' },
];

const iconMap: Record<NotificationType, React.ReactNode> = {
    critical: <AlertTriangle className="h-5 w-5 text-destructive" />,
    warning: <Info className="h-5 w-5 text-primary" />,
    info: <Bell className="h-5 w-5 text-muted-foreground" />,
    success: <CheckCircle className="h-5 w-5 text-accent-foreground" />,
}

const badgeMap: Record<NotificationType, React.ReactNode> = {
    critical: <Badge variant="destructive">Critical</Badge>,
    warning: <Badge variant="default">Warning</Badge>,
    info: <Badge variant="outline">Info</Badge>,
    success: <Badge variant="secondary" className="bg-accent text-accent-foreground">Success</Badge>,
}

export default function NotificationsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Smart Notifications</CardTitle>
                <CardDescription>Automated alerts for inventory, storage, and maintenance.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {notifications.map(n => (
                        <div key={n.id} className="flex items-start gap-4 p-4 border rounded-lg bg-card">
                            <div className="mt-1">{iconMap[n.type]}</div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold">{n.title}</p>
                                    <p className="text-xs text-muted-foreground">{n.time}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">{n.message}</p>
                            </div>
                            <div className="shrink-0">{badgeMap[n.type]}</div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
