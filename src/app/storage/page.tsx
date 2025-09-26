import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const doses = [
  { id: 'DOSE-001', source: 'Boar A1', collectionDate: '2024-05-01', quality: '95% Motility', location: 'Tank 1, Rack A', status: 'Available' },
  { id: 'DOSE-002', source: 'Boar B2', collectionDate: '2024-05-02', quality: '92% Motility', location: 'Tank 1, Rack B', status: 'Available' },
  { id: 'DOSE-003', source: 'Boar C3', collectionDate: '2024-05-03', quality: '88% Motility', location: 'Tank 2, Rack A', status: 'In Use' },
  { id: 'DOSE-004', source: 'Boar A1', collectionDate: '2024-05-04', quality: '96% Motility', location: 'Tank 1, Rack C', status: 'Available' },
  { id: 'DOSE-005', source: 'Boar D4', collectionDate: '2024-05-05', quality: '75% Motility', location: 'Tank 3, Rack A', status: 'Quarantined' },
];

export default function StoragePage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Storage Management</CardTitle>
                <CardDescription>
                Log and manage stored semen doses.
                </CardDescription>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Dose
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Dose ID</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Collection Date</TableHead>
              <TableHead>Quality</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {doses.map((dose) => (
              <TableRow key={dose.id}>
                <TableCell className="font-medium">{dose.id}</TableCell>
                <TableCell>{dose.source}</TableCell>
                <TableCell>{dose.collectionDate}</TableCell>
                <TableCell>{dose.quality}</TableCell>
                <TableCell>{dose.location}</TableCell>
                <TableCell>
                  <Badge variant={dose.status === 'Available' ? 'secondary' : dose.status === 'In Use' ? 'outline' : 'destructive'}>
                    {dose.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Assess Quality</DropdownMenuItem>
                      <DropdownMenuItem>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
