import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
export const Route = createFileRoute("/_site/policies/")({
  head: () => ({ meta: [{ title: "Policies — Vidyalaya" }] }),
  component: () => (
    <SimplePage title="School Policies" subtitle="Our approach to admissions, language, homework and student wellbeing."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Policies" }]}>
      <ul>
        <li><a href="/policies/admission">Admission Policy</a></li>
        <li><a href="/policies/language">Language Policy</a></li>
        <li><a href="/policies/no-homework">No-Homework Policy</a></li>
      </ul>
    </SimplePage>
  ),
});
