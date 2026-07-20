import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/hostel")({
  head: () => ({ meta: [{ title: "Hostel — Vidyalaya" }, { name: "description", content: "A safe home away from home." }] }),
  component: () => (
    <SimplePage title="Hostel" subtitle="A safe home away from home."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Hostel" }]}>
      <p>Welcome to the Hostel section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
