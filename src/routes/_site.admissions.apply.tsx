import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/admissions/apply")({
  head: () => ({ meta: [{ title: "Apply Online — Admissions — Vidyalaya" }] }),
  component: () => (
    <SimplePage title="Apply Online" subtitle="Complete the online admission enquiry."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admissions", to: "/admissions" }, { label: "Apply Online" }]}>
      <><p>The online application form will be available shortly. To register your interest, please email <a href="mailto:admissions@vidyalaya.edu.in">admissions@vidyalaya.edu.in</a> or call our admissions office.</p><h2>What you will need</h2><ul><li>Student birth certificate</li><li>Previous school report card</li><li>Passport-size photographs</li><li>Address proof</li></ul></>
    </SimplePage>
  ),
});
