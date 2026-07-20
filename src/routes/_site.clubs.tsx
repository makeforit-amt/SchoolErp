import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/clubs")({
  head: () => ({ meta: [{ title: "Clubs — Vidyalaya" }, { name: "description", content: "Student-led communities of interest." }] }),
  component: () => (
    <SimplePage title="Clubs" subtitle="Student-led communities of interest."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Clubs" }]}>
      <p>Welcome to the Clubs section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
