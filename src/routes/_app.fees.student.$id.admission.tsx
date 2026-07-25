import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Printer, Mail, MessageSquare, Receipt } from "lucide-react";
import { studentRepo, feeRepo } from "@/lib/erp-store";

export const Route = createFileRoute("/_app/fees/student/$id/admission")({
  // `loader` MUST be declared before `head` — see the note in
  // _app.students.$id.tsx.
  loader: ({ params }) => {
    const student = studentRepo.find(params.id);
    if (!student) throw notFound();
    return { studentId: params.id };
  },
  head: ({ params }) => ({ meta: [{ title: `Collect Fee ${params.id} — AVT NOVA` }, { name: "robots", content: "noindex" }] }),
  component: StudentFeePage,
});

type LineItem = { key: string; label: string; amount: number; enabled: boolean };

const defaultItems: LineItem[] = [
  { key: "admission", label: "Admission Fee", amount: 15000, enabled: true },
  { key: "tuition", label: "Tuition Fee (Term 1)", amount: 25000, enabled: true },
  { key: "books", label: "Book Fee", amount: 3500, enabled: true },
  { key: "uniform", label: "Uniform Fee", amount: 2500, enabled: false },
  { key: "transport", label: "Transport Fee", amount: 6000, enabled: false },
  { key: "hostel", label: "Hostel Fee", amount: 18000, enabled: false },
  { key: "lab", label: "Lab Fee", amount: 1500, enabled: false },
  { key: "exam", label: "Exam Fee", amount: 1200, enabled: false },
];

function fmtInr(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

function StudentFeePage() {
  const { studentId } = Route.useLoaderData();
  const navigate = useNavigate();
  const students = studentRepo.useAll();
  const student = students.find((s) => s.id === studentId)!;
  const invoices = feeRepo.useByStudent(studentId);
  const receipts = feeRepo.useReceiptsByStudent(studentId);
  const [items, setItems] = useState<LineItem[]>(defaultItems);
  const [scholarship, setScholarship] = useState(0);
  const [concession, setConcession] = useState(0);
  const [fine, setFine] = useState(0);
  const [mode, setMode] = useState<"Cash" | "UPI" | "Card" | "Net Banking" | "Cheque" | "Gateway">("UPI");
  const [reference, setReference] = useState("");
  const [amountPaid, setAmountPaid] = useState<number | "">("");
  const [processing, setProcessing] = useState(false);

  const subtotal = useMemo(() => items.filter((i) => i.enabled).reduce((s, i) => s + i.amount, 0), [items]);
  const grandTotal = Math.max(0, subtotal - scholarship - concession + fine);
  const pay = amountPaid === "" ? grandTotal : Number(amountPaid);

  function toggle(key: string) {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, enabled: !i.enabled } : i)));
  }
  function updateAmt(key: string, amt: number) {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, amount: amt } : i)));
  }

  async function collect(kind: "Full" | "Partial") {
    if (pay <= 0) { toast.error("Enter an amount to collect"); return; }
    if (kind === "Full" && pay < grandTotal) { toast.error("Full payment must cover grand total"); return; }
    setProcessing(true);
    try {
      const admInv = invoices.find((i) => i.term === "Admission Fee") ?? invoices[0];
      const r = feeRepo.collect({
        studentId, invoiceId: admInv?.id,
        term: items.filter((i) => i.enabled).map((i) => i.label).join(" + "),
        amount: pay, mode, reference,
      });
      toast.success(`Receipt ${r.id} · ${fmtInr(pay)} collected via ${mode}`);
      setAmountPaid("");
    } finally { setProcessing(false); }
  }

  return (
    <div className="pb-24">
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/students/$id" params={{ id: studentId }}><ArrowLeft className="mr-1 h-4 w-4" /> Student Profile</Link>
      </Button>
      <PageHeader
        title="Admission Fee Collection"
        description="Complete the fee flow — student, structure, payment, receipt."
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Student Context</CardTitle></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 sm:col-span-3">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  {student.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <div className="text-lg font-semibold">{student.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {student.admissionNo} · Roll {student.rollNo} · {student.className}-{student.section}
                  </div>
                </div>
                <Badge className="ml-auto" variant={student.feeStatus === "Paid" ? "default" : student.feeStatus === "Partial" ? "secondary" : "destructive"}>{student.feeStatus}</Badge>
              </div>
              <div><div className="text-xs text-muted-foreground">Guardian</div><div className="font-medium">{student.guardianName}</div></div>
              <div><div className="text-xs text-muted-foreground">Mobile</div><div className="font-mono">{student.phone}</div></div>
              <div><div className="text-xs text-muted-foreground">Admission Date</div><div>{student.admissionDate}</div></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Fee Structure</CardTitle></CardHeader>
            <CardContent>
              <div className="divide-y">
                {items.map((it) => (
                  <div key={it.key} className="flex items-center gap-3 py-2">
                    <input type="checkbox" className="h-4 w-4" checked={it.enabled} onChange={() => toggle(it.key)} />
                    <div className="flex-1 text-sm">{it.label}</div>
                    <Input className="w-32 text-right font-mono" type="number" value={it.amount} onChange={(e) => updateAmt(it.key, Number(e.target.value) || 0)} disabled={!it.enabled} />
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div><Label className="text-xs">Scholarship</Label><Input type="number" value={scholarship} onChange={(e) => setScholarship(Number(e.target.value) || 0)} /></div>
                <div><Label className="text-xs">Concession</Label><Input type="number" value={concession} onChange={(e) => setConcession(Number(e.target.value) || 0)} /></div>
                <div><Label className="text-xs">Fine</Label><Input type="number" value={fine} onChange={(e) => setFine(Number(e.target.value) || 0)} /></div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Payment</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label className="text-xs">Payment Mode</Label>
                <Select value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Cash", "UPI", "Card", "Net Banking", "Cheque", "Gateway"].map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div><Label className="text-xs">Reference / Txn #</Label><Input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="UTR / Cheque # / Auth code" /></div>
              <div>
                <Label className="text-xs">Amount to Collect</Label>
                <Input type="number" value={amountPaid} onChange={(e) => setAmountPaid(e.target.value === "" ? "" : Number(e.target.value))} placeholder={String(grandTotal)} />
              </div>
              <div className="sm:col-span-3 flex flex-wrap gap-2">
                <Button onClick={() => collect("Full")} disabled={processing}><Receipt className="mr-1 h-4 w-4" /> {processing ? "Processing…" : "Collect Full"}</Button>
                <Button variant="outline" onClick={() => collect("Partial")} disabled={processing}>Collect Partial</Button>
                <Button variant="outline" onClick={() => window.print()}><Printer className="mr-1 h-4 w-4" /> Print Receipt</Button>
                <Button variant="outline" onClick={() => toast.success("Receipt emailed")}> <Mail className="mr-1 h-4 w-4" /> Email</Button>
                <Button variant="outline" onClick={() => toast.success("Receipt sent on WhatsApp")}> <MessageSquare className="mr-1 h-4 w-4" /> WhatsApp</Button>
                <Button variant="ghost" onClick={() => navigate({ to: "/students/$id", params: { id: studentId } })}>Skip → Profile</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Receipts</CardTitle></CardHeader>
            <CardContent>
              {receipts.length === 0 ? <p className="text-sm text-muted-foreground">No collections yet.</p> : (
                <div className="divide-y text-sm">
                  {receipts.map((r) => (
                    <div key={r.id} className="flex items-center justify-between py-2">
                      <div>
                        <div className="font-medium">{r.term}</div>
                        <div className="text-xs text-muted-foreground">{r.id} · {new Date(r.at).toLocaleString()} · {r.mode}</div>
                      </div>
                      <div className="font-mono">{fmtInr(r.amount)}</div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit sticky top-4">
          <CardHeader><CardTitle className="text-base">Summary</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span className="font-mono">{fmtInr(subtotal)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Scholarship</span><span>-{fmtInr(scholarship)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Concession</span><span>-{fmtInr(concession)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Fine</span><span>+{fmtInr(fine)}</span></div>
            <div className="my-2 border-t pt-2 flex justify-between text-base font-semibold"><span>Grand Total</span><span className="font-mono">{fmtInr(grandTotal)}</span></div>
            <div className="flex justify-between"><span>Collecting Now</span><span className="font-mono">{fmtInr(pay)}</span></div>
            <div className="flex justify-between"><span>Balance After</span><span className="font-mono">{fmtInr(Math.max(0, grandTotal - pay))}</span></div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
