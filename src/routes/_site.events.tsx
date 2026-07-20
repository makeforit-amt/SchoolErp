import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/events")({
  head: () => ({ meta: [{ title: "Events — Vidyalaya" }, { name: "description", content: "Upcoming and past school events." }] }),
  component: () => (
    <SimplePage title="Events" subtitle="Upcoming and past school events."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Events" }]}>
      <p>Welcome to the Events section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
