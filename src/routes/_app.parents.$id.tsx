import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, KeyRound } from "lucide-react";
// Read through the store, not the frozen seed arrays — see _app.students.$id.tsx.
import { parentRepo, studentRepo } from "@/lib/erp-store";

import type { Parent } from "@/lib/erp-data";
import type { Student } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/parents/$id")({
  loader: ({ params }): { parent: Parent; children: Student[] } => {
    const parent = parentRepo.find(params.id);
    if (!parent) throw notFound();
    const children = studentRepo.findMany(parent.childrenIds);
    return { parent, children };
  },
  notFoundComponent: () => <div className="p-6 text-sm text-muted-foreground">Parent not found.</div>,
  component: ParentDetail,
});

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}

function ParentDetail() {
  const { parent, children } = Route.useLoaderData();
  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/parents"><ArrowLeft className="mr-1 h-4 w-4" /> Back to parents</Link>
      </Button>
      <PageHeader
        title={parent.name}
        description={`${parent.relationship} · ${parent.childrenIds.length} child${parent.childrenIds.length > 1 ? "ren" : ""} · ${parent.id}`}
        actions={
          <>
            <Button variant="outline" size="sm"><MessageSquare className="h-4 w-4" /> Message</Button>
            <Button variant="outline" size="sm"><KeyRound className="h-4 w-4" /> Reset portal</Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Personal & contact</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Field label="Relationship" value={parent.relationship} />
            <Field label="Occupation" value={parent.occupation} />
            <Field label="Qualification" value={parent.qualification} />
            <Field label="Mobile" value={parent.mobile} />
            <Field label="Email" value={parent.email} />
            <Field label="Portal" value={parent.portalActive ? "Active" : "Inactive"} />
            <div className="col-span-2 sm:col-span-3">
              <Field label="Address" value={parent.address} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Children</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {children.map((c: import("@/lib/mock-data").Student) => (
              <Link key={c.id} to="/students/$id" params={{ id: c.id }} className="block rounded-md border p-3 hover:border-primary/40 hover:bg-accent/40">
                <div className="text-sm font-semibold">{c.name}</div>
                <div className="text-xs text-muted-foreground">
                  Class {c.className}-{c.section} · Roll {c.rollNo} · #{c.admissionNo}
                </div>
                <Badge variant={c.feeStatus === "Paid" ? "default" : "secondary"} className="mt-1">Fees: {c.feeStatus}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
