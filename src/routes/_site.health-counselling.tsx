import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/health-counselling")({
  head: () => ({ meta: [{ title: "Health & Counselling — Vidyalaya" }, { name: "description", content: "Physical and emotional wellbeing." }] }),
  component: () => (
    <SimplePage title="Health & Counselling" subtitle="Physical and emotional wellbeing."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Health & Counselling" }]}>
      <p>Welcome to the Health & Counselling section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
