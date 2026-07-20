import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/achievements")({
  head: () => ({ meta: [{ title: "Achievements — Vidyalaya" }, { name: "description", content: "Recognition across academics, sports and the arts." }] }),
  component: () => (
    <SimplePage title="Achievements" subtitle="Recognition across academics, sports and the arts."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Achievements" }]}>
      <p>Welcome to the Achievements section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
