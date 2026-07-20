import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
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
import { students, classSections, getTodayAttendance } from "@/lib/mock-data";
import { Save } from "lucide-react";

export const Route = createFileRoute("/_app/attendance")({
  head: () => ({
    meta: [
      { title: "Attendance — AVT NOVA" },
      { name: "description", content: "Daily class attendance with bulk marking." },
    ],
  }),
  component: AttendancePage,
});

type Status = "Present" | "Absent" | "Late" | "Leave";
const STATUSES: Status[] = ["Present", "Absent", "Late", "Leave"];

const statusTone: Record<Status, string> = {
  Present: "bg-success/15 text-success border-success/30",
  Absent: "bg-destructive/15 text-destructive border-destructive/30",
  Late: "bg-warning/25 text-warning-foreground border-warning/40",
  Leave: "bg-muted text-muted-foreground border-border",
};

function AttendancePage() {
  const [section, setSection] = useState(classSections[0]);
  const [cls, sec] = section.split("-");
  const initial = useMemo(() => {
    const rows = getTodayAttendance(cls, sec);
    return Object.fromEntries(rows.map((r) => [r.studentId, r.status])) as Record<string, Status>;
  }, [cls, sec]);
  const [marks, setMarks] = useState<Record<string, Status>>(initial);

  // Reset when section changes
  useMemo(() => setMarks(initial), [initial]);

  const list = students.filter((s) => s.className === cls && s.section === sec);
  const counts = STATUSES.map((st) => ({
    st,
    n: Object.values(marks).filter((v) => v === st).length,
  }));

  function setAll(st: Status) {
    setMarks(Object.fromEntries(list.map((s) => [s.id, st])));
  }

  return (
    <div>
      <PageHeader
        title="Attendance"
        description={`Today · ${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}`}
        actions={
          <Button size="sm">
            <Save className="mr-2 h-4 w-4" /> Save Attendance
          </Button>
        }
      />

      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Class</span>
            <Select value={section} onValueChange={setSection}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {classSections.map((cs) => (
                  <SelectItem key={cs} value={cs}>
                    {cs}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {counts.map((c) => (
              <Badge key={c.st} variant="outline" className={statusTone[c.st]}>
                {c.st}: {c.n}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground self-center mr-1">Bulk mark:</span>
          {STATUSES.map((st) => (
            <Button key={st} variant="outline" size="sm" onClick={() => setAll(st)}>
              All {st}
            </Button>
          ))}
        </div>

        <div className="mt-4 overflow-x-auto rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">Roll</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="w-64 text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.rollNo}</TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-1 rounded-md border p-0.5">
                      {STATUSES.map((st) => {
                        const active = marks[s.id] === st;
                        return (
                          <button
                            key={st}
                            onClick={() => setMarks((m) => ({ ...m, [s.id]: st }))}
                            className={`rounded px-2 py-1 text-xs font-medium transition ${
                              active
                                ? statusTone[st] + " border"
                                : "text-muted-foreground hover:bg-muted"
                            }`}
                          >
                            {st[0]}
                          </button>
                        );
                      })}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {list.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="py-8 text-center text-sm text-muted-foreground">
                    No students in this section.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
