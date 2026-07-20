import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/admissions/process")({
  head: () => ({ meta: [{ title: "Admission Process — Admissions — Vidyalaya" }] }),
  component: () => (
    <SimplePage title="Admission Process" subtitle="Step-by-step guide to admission at Vidyalaya."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admissions", to: "/admissions" }, { label: "Admission Process" }]}>
      <><h2>Step-by-step</h2><ol><li>Enquiry — call or fill out our enquiry form.</li><li>Campus visit — meet our team and see the school.</li><li>Application — complete the online form.</li><li>Documents — submit required paperwork.</li><li>Interaction — meet with our admissions team.</li><li>Selection — decision communicated to families.</li><li>Fee payment — secure your seat.</li><li>Confirmation — welcome to Vidyalaya.</li></ol></>
    </SimplePage>
  ),
});
