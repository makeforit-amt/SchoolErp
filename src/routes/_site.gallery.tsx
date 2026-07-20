import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/gallery")({
  head: () => ({ meta: [{ title: "Gallery — Vidyalaya" }, { name: "description", content: "Moments from campus life." }] }),
  component: () => (
    <SimplePage title="Gallery" subtitle="Moments from campus life."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}>
      <p>Welcome to the Gallery section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
