import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/admissions/fee-structure")({
  head: () => ({ meta: [{ title: "Fee Structure — Admissions — Vidyalaya" }] }),
  component: () => (
    <SimplePage title="Fee Structure" subtitle="Transparent fees for the academic year."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admissions", to: "/admissions" }, { label: "Fee Structure" }]}>
      <><p>Detailed fee schedules are shared with families during the admission process. Please contact the admissions office for a fee card for your child grade.</p><h2>What fees cover</h2><ul><li>Tuition</li><li>Library and lab access</li><li>Sports and co-curricular programs</li><li>Assessments and examinations</li></ul><p>Transport and hostel fees, if applicable, are billed separately.</p></>
    </SimplePage>
  ),
});
