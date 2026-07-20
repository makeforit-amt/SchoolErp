import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/library")({
  head: () => ({ meta: [{ title: "Library — Vidyalaya" }, { name: "description", content: "A digital and physical library for every learner." }] }),
  component: () => (
    <SimplePage title="Library" subtitle="A digital and physical library for every learner."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Library" }]}>
      <p>Welcome to the Library section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
