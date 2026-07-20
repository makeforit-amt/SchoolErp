import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/alumni")({
  head: () => ({ meta: [{ title: "Alumni Network — Vidyalaya" }, { name: "description", content: "Vidyalaya graduates around the world." }] }),
  component: () => (
    <SimplePage title="Alumni Network" subtitle="Vidyalaya graduates around the world."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Alumni Network" }]}>
      <p>Welcome to the Alumni Network section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
