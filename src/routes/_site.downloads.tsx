import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/downloads")({
  head: () => ({ meta: [{ title: "Downloads — Vidyalaya" }, { name: "description", content: "Forms, brochures and documents." }] }),
  component: () => (
    <SimplePage title="Downloads" subtitle="Forms, brochures and documents."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Downloads" }]}>
      <p>Welcome to the Downloads section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
