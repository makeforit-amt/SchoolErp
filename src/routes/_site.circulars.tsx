import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/circulars")({
  head: () => ({ meta: [{ title: "Circulars — Vidyalaya" }, { name: "description", content: "Official school communications." }] }),
  component: () => (
    <SimplePage title="Circulars" subtitle="Official school communications."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Circulars" }]}>
      <p>Welcome to the Circulars section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
