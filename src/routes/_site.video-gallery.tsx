import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/video-gallery")({
  head: () => ({ meta: [{ title: "Video Gallery — Vidyalaya" }, { name: "description", content: "Watch campus stories." }] }),
  component: () => (
    <SimplePage title="Video Gallery" subtitle="Watch campus stories."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Video Gallery" }]}>
      <p>Welcome to the Video Gallery section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
