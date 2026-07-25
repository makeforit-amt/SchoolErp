import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/_app/allocations/timetable/")({
  head: () => ({ meta: [{ title: "Timetable Allocation — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: TimetableAllocation,
});

const periods = ["P1 08:30", "P2 09:20", "P3 10:10", "P4 11:15", "P5 12:05", "P6 13:15", "P7 14:00", "P8 14:50"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const sample: Record<string, string> = {
  "Mon-P1": "Mathematics · Mr. Rao",
  "Mon-P2": "English · Mrs. Iyer",
  "Mon-P3": "Science · Ms. Menon",
  "Tue-P1": "Physics · Mr. Sundar",
  "Tue-P4": "Chemistry · Ms. Priya",
  "Wed-P2": "History · Mr. Verma",
  "Thu-P5": "Computer Sci · Mrs. Kavita",
  "Fri-P6": "PE · Mr. Karthik",
};

export default function TimetableAllocation() {
  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-3">
        <Link to="/allocations"><ArrowLeft className="mr-1 h-4 w-4" /> Allocation Center</Link>
      </Button>
      <PageHeader
        title="Timetable Allocation — Grade VIII-A"
        description="Assign subjects, teachers and rooms. Conflicts are surfaced in real time."
        actions={
          <>
            <Button variant="outline" size="sm">Copy week</Button>
            <Button size="sm">Publish</Button>
          </>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-4">
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Published</p><p className="mt-1 text-xl font-semibold">32</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Draft</p><p className="mt-1 text-xl font-semibold">6</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Conflicts</p><p className="mt-1 flex items-center gap-1 text-xl font-semibold text-amber-600"><AlertTriangle className="h-4 w-4" /> 2</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs uppercase text-muted-foreground">Unallocated</p><p className="mt-1 text-xl font-semibold">4</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Weekly grid</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="min-w-full border-collapse text-xs">
            <thead>
              <tr>
                <th className="border-b p-2 text-left font-medium text-muted-foreground">Period</th>
                {days.map((d) => <th key={d} className="border-b p-2 text-left font-medium text-muted-foreground">{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {periods.map((p) => (
                <tr key={p}>
                  <td className="border-b p-2 font-mono text-muted-foreground">{p}</td>
                  {days.map((d) => {
                    const key = `${d}-${p.split(" ")[0]}`;
                    const val = sample[key];
                    return (
                      <td key={d} className="border-b p-2">
                        {val ? (
                          <div className="rounded border border-primary/30 bg-primary/5 p-1.5">
                            <div className="font-medium">{val.split(" · ")[0]}</div>
                            <div className="text-[10px] text-muted-foreground">{val.split(" · ")[1]}</div>
                          </div>
                        ) : (
                          <div className="rounded border border-dashed p-1.5 text-[10px] text-muted-foreground">+ Assign</div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader><CardTitle className="text-base">Conflicts</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center justify-between rounded border border-amber-500/40 bg-amber-500/5 p-3">
            <div>
              <p className="font-medium">Teacher double booking</p>
              <p className="text-xs text-muted-foreground">Mr. Rao is scheduled for VIII-A and IX-B on Wed P3.</p>
            </div>
            <Badge variant="destructive">Resolve</Badge>
          </div>
          <div className="flex items-center justify-between rounded border border-amber-500/40 bg-amber-500/5 p-3">
            <div>
              <p className="font-medium">Room clash</p>
              <p className="text-xs text-muted-foreground">Physics Lab 1 booked twice on Thu P5.</p>
            </div>
            <Badge variant="destructive">Resolve</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
