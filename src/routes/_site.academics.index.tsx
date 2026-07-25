import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/website/page-hero";
import { AdmissionCTA } from "@/components/website/admission-cta";
import { Card } from "@/components/ui/card";
import { programs } from "@/data/website";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_site/academics/")({
  head: () => ({
    meta: [
      { title: "Academics — Vidyalaya" },
      { name: "description", content: "Our CBSE academic programs from Balvatika to Grade XII." },
    ],
  }),
  component: AcademicsPage,
});

function AcademicsPage() {
  return (
    <>
      <PageHero
        title="Academics"
        subtitle="A CBSE curriculum designed for depth, breadth and joy — from early years to Grade XII."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Academics" }]}
        image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=2000&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <Card key={p.slug} className="group overflow-hidden pt-0">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">{p.grade}</div>
                <div className="mt-1 text-lg font-semibold">{p.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <Link to="/academics/$stage" params={{ stage: p.slug }} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
