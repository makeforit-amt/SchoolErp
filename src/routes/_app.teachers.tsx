import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout route for /teachers.
 *
 * Must render <Outlet /> and nothing else: this route has children, and a
 * parent only renders its children where it places <Outlet />. Rendering the
 * page body here instead made every child route display this page.
 * The page body now lives in `_app.teachers.index.tsx`.
 */
export const Route = createFileRoute("/_app/teachers")({
  component: Layout,
});

function Layout() {
  return <Outlet />;
}
