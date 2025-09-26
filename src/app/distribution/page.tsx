import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { MapPin, Settings2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const suppliers = [
    { name: 'Green Valley Farms', location: 'California, USA', strains: ['Alpha-Boar 7', 'Delta-Swine X'] },
    { name: 'Oak Ridge Genetics', location: 'Ontario, Canada', strains: ['Omega-Swine 3'] },
    { name: 'Sunnyside Breeders', location: 'Florida, USA', strains: ['Alpha-Boar 7', 'Gamma-Hog 2.0'] },
    { name: 'Prairie Boar Inc.', location: 'Saskatchewan, Canada', strains: ['Omega-Swine 3', 'Prairie King'] },
];

const recipients = [
    { name: 'Maple Leaf Farms', location: 'Quebec, Canada', needs: ['Alpha-Boar 7'] },
    { name: 'Sunshine Agriculture', location: 'Georgia, USA', needs: ['Omega-Swine 3', 'Gamma-Hog 2.0'] },
    { name: 'Western Hog Co.', location: 'Alberta, Canada', needs: ['Prairie King'] },
    { name: 'Midwest Genetics', location: 'Iowa, USA', needs: ['Alpha-Boar 7', 'Delta-Swine X'] },
];

export default function DistributionPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Distribution Network</CardTitle>
                <CardDescription>Connect with suppliers and recipients to facilitate efficient distribution.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="suppliers">
                    <div className="flex items-center justify-between mb-4">
                        <TabsList>
                            <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
                            <TabsTrigger value="recipients">Recipients</TabsTrigger>
                        </TabsList>
                        <Button variant="outline">
                            <Settings2 className="mr-2 h-4 w-4" />
                            Match Settings
                        </Button>
                    </div>
                    <TabsContent value="suppliers" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {suppliers.map(s => (
                            <Card key={s.name}>
                                <CardHeader>
                                    <CardTitle>{s.name}</CardTitle>
                                    <CardDescription className="flex items-center gap-1 pt-1">
                                        <MapPin className="h-3 w-3" /> {s.location}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <h4 className="font-semibold text-sm mb-2">Available Strains:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {s.strains.map(strain => <Badge variant="secondary" key={strain}>{strain}</Badge>)}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </TabsContent>
                    <TabsContent value="recipients" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                         {recipients.map(r => (
                            <Card key={r.name}>
                                <CardHeader>
                                    <CardTitle>{r.name}</CardTitle>

                                    <CardDescription className="flex items-center gap-1 pt-1">
                                        <MapPin className="h-3 w-3" /> {r.location}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <h4 className="font-semibold text-sm mb-2">Strain Requirements:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {r.needs.map(strain => <Badge variant="outline" key={strain}>{strain}</Badge>)}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    )
}
