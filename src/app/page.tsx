import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Box, Truck, Bell } from "lucide-react";
import { InventoryChart } from "@/components/dashboard/inventory-chart";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Inventory
            </CardTitle>
            <Box className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,250 Doses</div>
            <p className="text-xs text-muted-foreground">
              +5.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Distributions
            </CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-muted-foreground">
              +12% from last week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 Critical</div>
            <p className="text-xs text-muted-foreground">2 new alerts</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Inventory Overview</CardTitle>
            <CardDescription>
              Monthly inventory levels across all locations.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <InventoryChart />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Distributions</CardTitle>
            <CardDescription>
              A log of the most recent distributions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Recipient</TableHead>
                  <TableHead className="text-right">Strain</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Green Valley Farms</div>
                    <div className="text-sm text-muted-foreground">
                      California, USA
                    </div>
                  </TableCell>
                  <TableCell className="text-right">Alpha-Boar 7</TableCell>
                  <TableCell className="text-right">50 Doses</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Oak Ridge Genetics</div>
                    <div className="text-sm text-muted-foreground">
                      Ontario, Canada
                    </div>
                  </TableCell>
                  <TableCell className="text-right">Omega-Swine 3</TableCell>
                  <TableCell className="text-right">25 Doses</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell>
                    <div className="font-medium">Sunnyside Breeders</div>
                    <div className="text-sm text-muted-foreground">
                      Florida, USA
                    </div>
                  </TableCell>
                  <TableCell className="text-right">Alpha-Boar 7</TableCell>
                  <TableCell className="text-right">100 Doses</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
