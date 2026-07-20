import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/student-safety")({
  head: () => ({ meta: [{ title: "Student Safety — Vidyalaya" }, { name: "description", content: "Our safety policies and protocols." }] }),
  component: () => (
    <SimplePage title="Student Safety" subtitle="Our safety policies and protocols."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Student Safety" }]}>
      <p>Welcome to the Student Safety section of Vidyalaya.</p>
      <p>Detailed content for this section is being finalised. Please explore other parts of the website or contact us for more information.</p>
    </SimplePage>
  ),
});
