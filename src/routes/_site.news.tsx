import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/news")({
  head: () => ({ meta: [{ title: "News — Vidyalaya" }, { name: "description", content: "Latest news from campus." }] }),
  component: () => (
    <SimplePage title="News" subtitle="Latest news from campus."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "News" }]}>
      <p>Welcome to the News section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
