import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Plus, Download } from "lucide-react";
// Subscribe to the store instead of importing the frozen seed array, so parents
// created alongside a new student admission appear in this list.
import { parentRepo } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/parents/")({
  head: () => ({
    meta: [
      { title: "Parents — AVT NOVA" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ParentsPage,
});

function ParentsPage() {
  const parents = parentRepo.useAll();
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return parents;
    return parents.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.mobile.includes(s) ||
        p.email.toLowerCase().includes(s) ||
        p.id.toLowerCase().includes(s),
    );
  }, [q, parents]);

  return (
    <div>
      <PageHeader
        title="Parents & Guardians"
        description={`${parents.length} parent records · ${parents.filter((p) => p.childrenIds.length > 1).length} with multiple children.`}
        actions={
          <>
            <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Export</Button>
            <Button size="sm"><Plus className="h-4 w-4" /> Add Parent</Button>
          </>
        }
      />

      <div className="mb-4 flex items-center gap-2">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search parent, mobile, email…" className="pl-9" />
        </div>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Parent ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Relationship</TableHead>
              <TableHead>Mobile</TableHead>
              <TableHead>Occupation</TableHead>
              <TableHead>Children</TableHead>
              <TableHead>Portal</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice(0, 40).map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono text-xs">{p.id}</TableCell>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell><Badge variant="outline">{p.relationship}</Badge></TableCell>
                <TableCell className="font-mono text-xs">{p.mobile}</TableCell>
                <TableCell>{p.occupation}</TableCell>
                <TableCell>{p.childrenIds.length}</TableCell>
                <TableCell>
                  <Badge variant={p.portalActive ? "default" : "secondary"}>
                    {p.portalActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link to="/parents/$id" params={{ id: p.id }}>View</Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
