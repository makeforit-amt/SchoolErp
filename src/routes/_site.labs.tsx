import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/labs")({
  head: () => ({ meta: [{ title: "Laboratories — Vidyalaya" }, { name: "description", content: "Science, computing and language labs." }] }),
  component: () => (
    <SimplePage title="Laboratories" subtitle="Science, computing and language labs."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Laboratories" }]}>
      <p>Welcome to the Laboratories section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
