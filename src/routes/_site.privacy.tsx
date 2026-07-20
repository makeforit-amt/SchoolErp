import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Vidyalaya" }, { name: "description", content: "How we handle your information." }] }),
  component: () => (
    <SimplePage title="Privacy Policy" subtitle="How we handle your information."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]}>
      <p>Welcome to the Privacy Policy section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
