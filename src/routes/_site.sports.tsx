import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/sports")({
  head: () => ({ meta: [{ title: "Sports — Vidyalaya" }, { name: "description", content: "20+ disciplines and expert coaching." }] }),
  component: () => (
    <SimplePage title="Sports" subtitle="20+ disciplines and expert coaching."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Sports" }]}>
      <p>Welcome to the Sports section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
