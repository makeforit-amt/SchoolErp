import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Download, ArrowLeft } from "lucide-react";

type CategoryDef = {
  title: string;
  description: string;
  columns: string[];
  rows: string[][];
};

const CATEGORIES: Record<string, CategoryDef> = {
  organization: {
    title: "Organization, Schools & Branches",
    description: "Institutional hierarchy that scopes every AVT NOVA record.",
    columns: ["Code", "Name", "Type", "Location", "Status"],
    rows: [
      ["ORG-001", "AVT NOVA Trust", "Organization", "Karaikal", "Active"],
      ["SCH-001", "Vidyalaya Public School", "School", "Main Campus", "Active"],
      ["BR-001", "Main Campus", "Branch", "Karaikal", "Active"],
      ["BR-002", "North Campus", "Branch", "Nagapattinam", "Active"],
      ["BR-003", "City Extension", "Branch", "Puducherry", "Draft"],
    ],
  },
  academic: {
    title: "Academic Setup",
    description: "Boards, mediums, classes, sections, subjects, periods, rooms and houses.",
    columns: ["Code", "Name", "Type", "Applies To", "Status"],
    rows: [
      ["AY-2526", "2025-26", "Academic Year", "All Branches", "Current"],
      ["AY-2627", "2026-27", "Academic Year", "All Branches", "Planned"],
      ["BRD-CBSE", "CBSE", "Board", "Grades I–XII", "Active"],
      ["MED-EN", "English", "Medium", "All", "Active"],
      ["CLS-X", "Grade X", "Class", "Secondary", "Active"],
      ["SEC-XA", "X-A", "Section", "Grade X", "Active"],
      ["SUB-MAT", "Mathematics", "Subject", "VI–XII", "Active"],
      ["SUB-SCI", "General Science", "Subject", "VI–VIII", "Active"],
      ["PER-P1", "Period 1", "Period", "08:30 – 09:15", "Active"],
      ["ROOM-101", "Room 101", "Room", "Ground floor", "Active"],
      ["HSE-RED", "Red House", "House", "All students", "Active"],
    ],
  },
};

export const Route = createFileRoute("/_app/master/$category")({
  head: ({ params }) => ({
    meta: [
      { title: `${CATEGORIES[params.category]?.title ?? "Master"} — AVT NOVA` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  const def = CATEGORIES[category];

  if (!def) {
    return (
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-3">
          <Link to="/master"><ArrowLeft className="mr-1 h-4 w-4" /> Back to Master Hub</Link>
        </Button>
        <PageHeader title="Coming soon" description={`The "${category}" master is scaffolded and will be enabled shortly.`} />
      </div>
    );
  }

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/master"><ArrowLeft className="mr-1 h-4 w-4" /> Master Hub</Link>
      </Button>
      <PageHeader
        title={def.title}
        description={def.description}
        actions={
          <>
            <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Export</Button>
            <Button size="sm"><Plus className="h-4 w-4" /> Add</Button>
          </>
        }
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                {def.columns.map((c) => <TableHead key={c}>{c}</TableHead>)}
                <TableHead className="w-32 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {def.rows.map((row, i) => (
                <TableRow key={i}>
                  {row.map((cell, ci) => (
                    <TableCell key={ci} className={ci === 0 ? "font-mono text-xs" : ""}>
                      {ci === row.length - 1 ? (
                        <Badge variant={cell === "Active" || cell === "Current" ? "default" : "secondary"}>{cell}</Badge>
                      ) : cell}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
