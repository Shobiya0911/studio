import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { InventoryChart } from "@/components/dashboard/inventory-chart";
import { Warehouse, Droplets, Thermometer } from "lucide-react";

const locations = [
    { name: 'Main Storage (Site A)', capacity: 5000, current: 4250, temp: -196, unit: 'Tank 1-5' },
    { name: 'Secondary Storage (Site A)', capacity: 2000, current: 800, temp: -196, unit: 'Tank 6-7' },
    { name: 'Distribution Hub (Site B)', capacity: 1000, current: 950, temp: -196, unit: 'Mobile Unit 1' },
    { name: 'Quarantine Unit (Site A)', capacity: 500, current: 50, temp: -196, unit: 'Tank 8' },
]

export default function InventoryPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Inventory Tracking</CardTitle>
                    <CardDescription>Track the current inventory of available semen doses in different storage locations.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    {locations.map(loc => (
                        <Card key={loc.name}>
                            <CardHeader className="pb-4">
                                <CardTitle className="text-lg flex items-center justify-between">
                                    <span>{loc.name}</span>
                                    <Warehouse className="h-5 w-5 text-muted-foreground" />
                                </CardTitle>
                                <CardDescription>{loc.unit}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <Progress value={(loc.current/loc.capacity)*100} />
                                    <div className="flex justify-between text-sm pt-1">
                                        <span className="flex items-center gap-1.5 text-muted-foreground"><Droplets className="h-4 w-4" /> {loc.current.toLocaleString()} / {loc.capacity.toLocaleString()} Doses</span>
                                        <span className="flex items-center gap-1.5 text-muted-foreground"><Thermometer className="h-4 w-4" /> {loc.temp}°C</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Inventory Trends</CardTitle>
                    <CardDescription>
                    Monthly inventory levels across all strains.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <InventoryChart />
                </CardContent>
            </Card>
        </div>
    )
}
