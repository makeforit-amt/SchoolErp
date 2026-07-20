import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/admissions/faq")({
  head: () => ({ meta: [{ title: "Admissions FAQ — Admissions — Vidyalaya" }] }),
  component: () => (
    <SimplePage title="Admissions FAQ" subtitle="Answers to common admission questions."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admissions", to: "/admissions" }, { label: "Admissions FAQ" }]}>
      <><h2>When do admissions open?</h2><p>Admissions for the next academic year typically open in October.</p><h2>Is there an entrance test?</h2><p>For Grade I onwards there is a grade-appropriate interaction, not a traditional test.</p><h2>Do you offer transport?</h2><p>Yes, we operate a fleet of GPS-tracked buses covering major routes across the city.</p><h2>What are the class sizes?</h2><p>We maintain small class sizes with a 1:15 teacher-to-student ratio.</p></>
    </SimplePage>
  ),
});
