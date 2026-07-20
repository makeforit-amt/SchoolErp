import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/careers")({
  head: () => ({ meta: [{ title: "Careers — Vidyalaya" }, { name: "description", content: "Join the Vidyalaya faculty and staff." }] }),
  component: () => (
    <SimplePage title="Careers" subtitle="Join the Vidyalaya faculty and staff."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}>
      <p>Welcome to the Careers section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
