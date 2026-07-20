import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/toppers")({
  head: () => ({ meta: [{ title: "Our Toppers — Vidyalaya" }, { name: "description", content: "Celebrating our students' successes." }] }),
  component: () => (
    <SimplePage title="Our Toppers" subtitle="Celebrating our students' successes."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Our Toppers" }]}>
      <p>Welcome to the Our Toppers section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
