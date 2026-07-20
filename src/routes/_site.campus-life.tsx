import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/campus-life")({
  head: () => ({ meta: [{ title: "Campus Life — Vidyalaya" }, { name: "description", content: "A vibrant campus, every day." }] }),
  component: () => (
    <SimplePage title="Campus Life" subtitle="A vibrant campus, every day."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Campus Life" }]}>
      <p>Welcome to the Campus Life section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
