import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, CalendarPlus } from "lucide-react";
import { ptmEvents } from "@/lib/erp-data";

export const Route = createFileRoute("/_app/ptm")({
  head: () => ({ meta: [{ title: "PTM — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: PTMPage,
});

function PTMPage() {
  const upcoming = ptmEvents.filter((e) => e.status === "Upcoming");
  const completed = ptmEvents.filter((e) => e.status === "Completed");
  const invited = ptmEvents.reduce((s, e) => s + e.invited, 0);
  const confirmed = ptmEvents.reduce((s, e) => s + e.confirmed, 0);

  return (
    <div>
      <PageHeader
        title="Parent-Teacher Meetings"
        description="Schedule meetings, publish slots, and track parent participation across classes."
        actions={
          <>
            <Button variant="outline" size="sm"><CalendarPlus className="h-4 w-4" /> Meeting Calendar</Button>
            <Button size="sm"><Plus className="h-4 w-4" /> Create PTM</Button>
          </>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Upcoming</p><p className="mt-1 text-2xl font-semibold">{upcoming.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Parents Invited</p><p className="mt-1 text-2xl font-semibold">{invited}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Confirmed</p><p className="mt-1 text-2xl font-semibold">{confirmed}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Completed (30d)</p><p className="mt-1 text-2xl font-semibold">{completed.length}</p></CardContent></Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Meeting</TableHead>
              <TableHead>Class/Section</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Mode</TableHead>
              <TableHead>Invited</TableHead>
              <TableHead>Confirmed</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ptmEvents.map((e) => (
              <TableRow key={e.id}>
                <TableCell className="font-medium">{e.title}</TableCell>
                <TableCell>{e.classSection}</TableCell>
                <TableCell>{e.date}</TableCell>
                <TableCell><Badge variant="outline">{e.mode}</Badge></TableCell>
                <TableCell>{e.invited}</TableCell>
                <TableCell>{e.confirmed}</TableCell>
                <TableCell>
                  <Badge variant={e.status === "Completed" ? "default" : e.status === "Upcoming" ? "secondary" : "outline"}>
                    {e.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-1">
                  <Button variant="ghost" size="sm">Slots</Button>
                  <Button variant="ghost" size="sm">Notes</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
