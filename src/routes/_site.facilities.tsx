import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/facilities")({
  head: () => ({ meta: [{ title: "Facilities — Vidyalaya" }, { name: "description", content: "Infrastructure that supports great learning." }] }),
  component: () => (
    <SimplePage title="Facilities" subtitle="Infrastructure that supports great learning."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Facilities" }]}>
      <p>Welcome to the Facilities section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
