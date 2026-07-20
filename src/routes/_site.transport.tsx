import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/transport")({
  head: () => ({ meta: [{ title: "Transport — Vidyalaya" }, { name: "description", content: "Safe school transport across the city." }] }),
  component: () => (
    <SimplePage title="Transport" subtitle="Safe school transport across the city."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Transport" }]}>
      <p>Welcome to the Transport section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
