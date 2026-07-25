import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout route for /academics.
 *
 * Must render <Outlet /> and nothing else: this route has children, and a
 * parent only renders its children where it places <Outlet />. Rendering the
 * page body here instead made every child route display this page.
 * The page body now lives in `_site.academics.index.tsx`.
 */
export const Route = createFileRoute("/_site/academics")({
  component: Layout,
});

function Layout() {
  return <Outlet />;
}
