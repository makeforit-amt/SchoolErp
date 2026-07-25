import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout route for /students.
 *
 * This file MUST NOT render the list itself. `_app.students.$id.tsx` and
 * `_app.students.new.tsx` are its children, and a parent route only renders its
 * children where it places <Outlet />. When this file rendered the list
 * directly (with no Outlet), /students/$id and /students/new both matched but
 * displayed the list page instead of the child page.
 *
 * The list now lives in `_app.students.index.tsx`, which owns `/students`.
 */
export const Route = createFileRoute("/_app/students")({
  component: StudentsLayout,
});

function StudentsLayout() {
  return <Outlet />;
}
