import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/public-disclosure")({
  head: () => ({ meta: [{ title: "Public Disclosure — Vidyalaya" }, { name: "description", content: "Mandatory disclosure and public information." }] }),
  component: () => (
    <SimplePage title="Public Disclosure" subtitle="Mandatory disclosure and public information."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Public Disclosure" }]}>
      <p>Welcome to the Public Disclosure section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
