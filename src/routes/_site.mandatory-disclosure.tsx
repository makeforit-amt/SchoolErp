import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/mandatory-disclosure")({
  head: () => ({ meta: [{ title: "Mandatory Disclosure — Vidyalaya" }, { name: "description", content: "CBSE mandatory public disclosure." }] }),
  component: () => (
    <SimplePage title="Mandatory Disclosure" subtitle="CBSE mandatory public disclosure."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Mandatory Disclosure" }]}>
      <p>Welcome to the Mandatory Disclosure section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
