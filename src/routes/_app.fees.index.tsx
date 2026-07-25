import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { feeInvoices, students } from "@/lib/mock-data";
import { Search, Receipt } from "lucide-react";

export const Route = createFileRoute("/_app/fees/")({
  head: () => ({
    meta: [
      { title: "Fees — AVT NOVA" },
      { name: "description", content: "Fee invoices, collection and outstanding dues." },
    ],
  }),
  component: FeesPage,
});

function fmtInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function FeesPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return feeInvoices
      .map((inv) => ({ inv, stu: students.find((x) => x.id === inv.studentId)! }))
      .filter(({ inv, stu }) => {
        if (status !== "all" && inv.status !== status) return false;
        if (!s) return true;
        return (
          stu.name.toLowerCase().includes(s) ||
          stu.admissionNo.toLowerCase().includes(s)
        );
      });
  }, [q, status]);

  const totals = useMemo(() => {
    const invoiced = rows.reduce((n, r) => n + r.inv.amount, 0);
    const collected = rows.reduce((n, r) => n + r.inv.paid, 0);
    return { invoiced, collected, outstanding: invoiced - collected };
  }, [rows]);

  return (
    <div>
      <PageHeader
        title="Fees"
        description="Term-wise invoices with quick collection."
        actions={
          <Button size="sm">
            <Receipt className="mr-2 h-4 w-4" /> Collect Fee
          </Button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Invoiced</p>
            <p className="mt-1 text-xl font-semibold">{fmtInr(totals.invoiced)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Collected</p>
            <p className="mt-1 text-xl font-semibold text-success">{fmtInr(totals.collected)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Outstanding</p>
            <p className="mt-1 text-xl font-semibold text-destructive">
              {fmtInr(totals.outstanding)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="p-4">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by student name or admission #"
              className="pl-8"
            />
          </div>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Partial">Partial</SelectItem>
              <SelectItem value="Due">Due</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <p className="ml-auto text-xs text-muted-foreground">{rows.length} invoices</p>
        </div>

        <div className="overflow-x-auto rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Term</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Paid</TableHead>
                <TableHead className="text-right">Balance</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.slice(0, 40).map(({ inv, stu }) => (
                <TableRow key={inv.id}>
                  <TableCell>
                    <div className="font-medium">{stu.name}</div>
                    <div className="text-xs text-muted-foreground">{stu.admissionNo}</div>
                  </TableCell>
                  <TableCell>
                    {stu.className}-{stu.section}
                  </TableCell>
                  <TableCell>{inv.term}</TableCell>
                  <TableCell className="text-right font-mono">
                    {fmtInr(inv.amount)}
                  </TableCell>
                  <TableCell className="text-right font-mono">{fmtInr(inv.paid)}</TableCell>
                  <TableCell className="text-right font-mono">
                    {fmtInr(inv.amount - inv.paid)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{inv.dueDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        inv.status === "Paid"
                          ? "default"
                          : inv.status === "Overdue"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {inv.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {rows.length > 40 ? (
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Showing first 40 · pagination coming with backend integration
          </p>
        ) : null}
      </Card>
    </div>
  );
}
