import { createFileRoute } from "@tanstack/react-router";
import { ModuleHub } from "@/components/module-hub";
import { erpOverview } from "@/lib/erp-data";

export const Route = createFileRoute("/_app/allocations/")({
  head: () => ({ meta: [{ title: "Allocation Center — AVT NOVA" }, { name: "robots", content: "noindex" }] }),
  component: AllocationsHub,
});

function AllocationsHub() {
  const o = erpOverview();
  return (
    <ModuleHub
      title="Allocation Center"
      description="Wire students, parents, teachers, classes, subjects, rooms and shifts together. Every allocation is auditable, effective-dated and conflict-checked."
      kpis={[
        { label: "Students", value: o.students },
        { label: "Teachers", value: o.teachers },
        { label: "Sections", value: o.sections },
        { label: "Rooms", value: 42 },
      ]}
      sections={[
        {
          title: "Student allocations",
          tiles: [
            { label: "Student → Parent / Guardian", to: "/parents", description: "Map students to one or more guardians." },
            { label: "Student → Class & Section", to: "/students", description: "Assign class, section and roll number." },
            { label: "Student → House" },
            { label: "Student → Transport Route" },
            { label: "Student → Hostel / Room / Bed" },
          ],
        },
        {
          title: "Teacher allocations",
          tiles: [
            { label: "Teacher → Subject", to: "/teachers" },
            { label: "Teacher → Class / Section", to: "/teachers" },
            { label: "Class Teacher assignment", to: "/teachers" },
            { label: "Teacher → Room / Lab" },
            { label: "Substitute teacher pool" },
          ],
        },
        {
          title: "Employee allocations",
          tiles: [
            { label: "Employee → Department", to: "/employees" },
            { label: "Employee → Designation", to: "/employees" },
            { label: "Employee → Branch", to: "/employees" },
            { label: "Employee → Shift", to: "/employees" },
          ],
        },
        {
          title: "Attendance allocation",
          tiles: [
            { label: "Attendance method (Manual / QR / RFID / Biometric)" },
            { label: "Class attendance owner" },
            { label: "Subject attendance owner" },
            { label: "Staff attendance supervisor" },
          ],
        },
        {
          title: "Timetable allocation",
          tiles: [
            { label: "Weekly grid (drag & drop)", to: "/allocations/timetable" },
            { label: "Teacher-centric view", to: "/allocations/timetable/teachers" },
            { label: "Class-centric view", to: "/allocations/timetable/classes" },
            { label: "Conflict detection", to: "/allocations/timetable", badge: "auto" },
          ],
        },
      ]}
    />
  );
}
