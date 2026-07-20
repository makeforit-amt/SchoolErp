import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/admissions/eligibility")({
  head: () => ({ meta: [{ title: "Eligibility — Admissions — Vidyalaya" }] }),
  component: () => (
    <SimplePage title="Eligibility" subtitle="Age criteria and admission requirements."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admissions", to: "/admissions" }, { label: "Eligibility" }]}>
      <><h2>Age criteria</h2><ul><li>Balvatika — 3 to 6 years</li><li>Grade I — completed 6 years by 31 March</li><li>Grades II onwards — as per age-grade guidelines</li></ul><h2>Documents</h2><ul><li>Birth certificate</li><li>Aadhaar card</li><li>Previous report card</li><li>Transfer certificate (Grade II+)</li></ul></>
    </SimplePage>
  ),
});
