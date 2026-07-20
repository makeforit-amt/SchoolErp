import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/infrastructure")({
  head: () => ({ meta: [{ title: "Infrastructure — Vidyalaya" }, { name: "description", content: "Our modern campus infrastructure." }] }),
  component: () => (
    <SimplePage title="Infrastructure" subtitle="Our modern campus infrastructure."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Infrastructure" }]}>
      <p>Welcome to the Infrastructure section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
