import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/website/page-hero";
import { AdmissionCTA } from "@/components/website/admission-cta";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, FileText, IndianRupee, HelpCircle, ListChecks, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_site/admissions/")({
  head: () => ({
    meta: [
      { title: "Admissions — Vidyalaya" },
      { name: "description", content: "Applications open for 2026-27. Learn about our admission process, eligibility and fee structure." },
      { property: "og:title", content: "Admissions — Vidyalaya" },
      { property: "og:description", content: "Applications open for 2026-27." },
    ],
  }),
  component: AdmissionsPage,
});

const steps = [
  "Enquiry",
  "Campus Visit",
  "Application",
  "Documents",
  "Interaction",
  "Selection",
  "Fee Payment",
  "Confirmation",
];

const cards = [
  { title: "Admission Process", to: "/admissions/process", icon: ListChecks, description: "The step-by-step journey from enquiry to enrolment." },
  { title: "Eligibility", to: "/admissions/eligibility", icon: CheckCircle2, description: "Age criteria and documents required for each grade." },
  { title: "Fee Structure", to: "/admissions/fee-structure", icon: IndianRupee, description: "Transparent fee details for the academic year." },
  { title: "FAQ", to: "/admissions/faq", icon: HelpCircle, description: "Answers to the questions we hear most often." },
];

function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions 2026-27 are open"
        subtitle="A warm welcome to families considering Vidyalaya. Learn about our program and apply online."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Admissions" }]}
        image="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=2000&q=80"
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-11">
            <Link to="/admissions/apply">Apply online <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-11 border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white">
            <Link to="/contact">Book a campus visit</Link>
          </Button>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Link key={c.to} to={c.to}>
              <Card className="h-full p-5 transition-shadow hover:shadow-md">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold">{c.title}</div>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl font-bold tracking-tight">Admission process at a glance</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s} className="rounded-xl border bg-card p-4">
                <div className="text-xs font-semibold text-primary">Step {i + 1}</div>
                <div className="mt-1 font-semibold">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl font-bold tracking-tight">Documents required</h2>
        <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
          {[
            "Completed application form",
            "Student's birth certificate",
            "Passport-size photographs (4)",
            "Previous school report card",
            "Transfer certificate (if applicable)",
            "Aadhaar card of student and parents",
            "Address proof",
            "Medical certificate",
          ].map((d) => (
            <li key={d} className="flex items-center gap-2 rounded-lg border bg-card p-3">
              <FileText className="h-4 w-4 text-primary" /> {d}
            </li>
          ))}
        </ul>
      </section>

      <AdmissionCTA />
    </>
  );
}
