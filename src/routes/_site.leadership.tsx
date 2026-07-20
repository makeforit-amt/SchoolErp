import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/website/page-hero";
import { AdmissionCTA } from "@/components/website/admission-cta";
import { Card } from "@/components/ui/card";
import { leadership } from "@/data/website";

export const Route = createFileRoute("/_site/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership Team — Vidyalaya" },
      { name: "description", content: "Meet the leaders who guide our school." },
    ],
  }),
  component: LeadershipPage,
});

function LeadershipPage() {
  return (
    <>
      <PageHero
        title="Leadership Team"
        subtitle="Meet the people who guide our school with purpose and care."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Leadership" }]}
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((l) => (
            <Card key={l.name} className="overflow-hidden pt-0">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={l.image} alt={l.name} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">{l.role}</div>
                <div className="mt-1 font-semibold">{l.name}</div>
                <p className="mt-2 text-sm text-muted-foreground">"{l.message}"</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <AdmissionCTA />
    </>
  );
}
