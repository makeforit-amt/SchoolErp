import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/creative-arts")({
  head: () => ({ meta: [{ title: "Creative Arts — Vidyalaya" }, { name: "description", content: "Visual and performing arts at Vidyalaya." }] }),
  component: () => (
    <SimplePage title="Creative Arts" subtitle="Visual and performing arts at Vidyalaya."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Creative Arts" }]}>
      <p>Welcome to the Creative Arts section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
