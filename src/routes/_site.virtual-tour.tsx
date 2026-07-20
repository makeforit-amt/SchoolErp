import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/virtual-tour")({
  head: () => ({ meta: [{ title: "Virtual Tour — Vidyalaya" }, { name: "description", content: "Walk through campus online." }] }),
  component: () => (
    <SimplePage title="Virtual Tour" subtitle="Walk through campus online."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Virtual Tour" }]}>
      <p>Welcome to the Virtual Tour section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
