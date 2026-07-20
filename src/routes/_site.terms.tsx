import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/terms")({
  head: () => ({ meta: [{ title: "Terms of Use — Vidyalaya" }, { name: "description", content: "Website terms and conditions." }] }),
  component: () => (
    <SimplePage title="Terms of Use" subtitle="Website terms and conditions."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Terms of Use" }]}>
      <p>Welcome to the Terms of Use section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
