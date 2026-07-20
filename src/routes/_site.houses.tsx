import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/houses")({
  head: () => ({ meta: [{ title: "Houses — Vidyalaya" }, { name: "description", content: "The four Vidyalaya houses." }] }),
  component: () => (
    <SimplePage title="Houses" subtitle="The four Vidyalaya houses."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Houses" }]}>
      <p>Welcome to the Houses section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
