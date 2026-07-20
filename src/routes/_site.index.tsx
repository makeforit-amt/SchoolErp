import { createFileRoute, Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { HeroSlider } from "@/components/website/hero-slider";
import { StatsSection } from "@/components/website/stats-section";
import { SectionHeading } from "@/components/website/section-heading";
import { AdmissionCTA } from "@/components/website/admission-cta";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEFAULT_TENANT as schoolConfig } from "@/config/tenants";
import {
  programs,
  leadership,
  whyChooseUs,
  campusLife,
  achievements,
  toppers,
  news,
  events,
  testimonials,
  quickLinks,
  galleryImages,
} from "@/data/website";
import { ArrowRight, Calendar, MapPin, Play } from "lucide-react";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: `${schoolConfig.name} — ${schoolConfig.motto}` },
      { name: "description", content: `${schoolConfig.name}: CBSE-affiliated school in ${schoolConfig.address.city}. Admissions open for ${schoolConfig.academicYear}. Explore academics, campus life and apply online.` },
      { property: "og:title", content: schoolConfig.name },
      { property: "og:description", content: `A premier CBSE-affiliated school. ${schoolConfig.motto}.` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Circle;
  return <Cmp className={className} />;
}

function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Quick access */}
      <section className="mx-auto -mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-card p-2 shadow-lg sm:grid-cols-3 md:grid-cols-6">
          {quickLinks.map((q) => (
            <Link
              key={q.to}
              to={q.to}
              className="group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon name={q.icon} className="h-4 w-4" />
              </span>
              <span className="truncate">{q.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionHeading eyebrow="What's happening" title="School highlights" description="Achievements, events and notices from across the campus." />
        <Tabs defaultValue="events" className="mt-8">
          <TabsList>
            <TabsTrigger value="events">Upcoming Events</TabsTrigger>
            <TabsTrigger value="news">Latest News</TabsTrigger>
            <TabsTrigger value="notices">Notices</TabsTrigger>
          </TabsList>
          <TabsContent value="events" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2">
              {events.slice(0, 4).map((e) => (
                <Card key={e.title} className="p-5">
                  <div className="flex gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-primary">{e.date} · {e.time}</div>
                      <div className="mt-0.5 font-semibold">{e.title}</div>
                      <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" /> {e.venue}</div>
                      <p className="mt-2 text-sm text-muted-foreground">{e.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="news" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2">
              {news.slice(0, 4).map((n) => (
                <Card key={n.slug} className="overflow-hidden">
                  <div className="flex gap-0">
                    <img src={n.image} alt="" className="h-32 w-32 shrink-0 object-cover" loading="lazy" />
                    <div className="p-4">
                      <div className="text-xs font-semibold text-primary">{n.category} · {n.date}</div>
                      <div className="mt-1 font-semibold">{n.title}</div>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{n.excerpt}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="notices" className="mt-6">
            <Card className="divide-y">
              {[
                "PTM for Grades VI–X on 20 December 2025",
                "Winter break from 24 Dec 2025 to 2 Jan 2026",
                "Fee payment for Q4 due by 10 January 2026",
                "Annual Sports Day rehearsals begin 8 January",
              ].map((line, i) => (
                <div key={i} className="flex items-center justify-between gap-3 p-4 text-sm">
                  <span className="font-medium text-foreground">{line}</span>
                  <Button variant="ghost" size="sm" asChild><Link to="/circulars">View</Link></Button>
                </div>
              ))}
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      <StatsSection />

      {/* About */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=80"
              alt="Students in classroom"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-4 hidden max-w-[220px] rounded-xl border bg-card p-4 shadow-lg md:block">
              <div className="text-3xl font-bold text-primary">{schoolConfig.stats.yearsOfExcellence}+</div>
              <div className="text-xs font-medium text-muted-foreground">Years shaping young minds</div>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="About the school" title={`A school that knows every student`} description={`${schoolConfig.name} is a CBSE-affiliated school in ${schoolConfig.address.city}, known for academic rigour, rich co-curricular life and a warm, personal culture of care.`} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Values-led education", "Small mentor groups", "Modern infrastructure", "Global outlook"].map((v) => (
                <li key={v} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary">✓</span>
                  {v}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button asChild><Link to="/about">Learn more <ArrowRight className="h-4 w-4" /></Link></Button>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Academic programs" title="A continuum of learning" description="From early years to Grade XII, a curriculum designed for depth, breadth and joy." />
            <Button asChild variant="ghost"><Link to="/academics">Explore all <ArrowRight className="h-4 w-4" /></Link></Button>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <Card key={p.slug} className="group overflow-hidden pt-0">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">{p.grade}</div>
                  <div className="mt-1 text-lg font-semibold">{p.title}</div>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                  <Link to="/academics/$stage" params={{ stage: p.slug }} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading eyebrow="Leadership" title="Messages from our leaders" align="center" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((l) => (
            <Card key={l.name} className="overflow-hidden pt-0">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={l.image} alt={l.name} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">{l.role}</div>
                <div className="mt-1 font-semibold">{l.name}</div>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">"{l.message}"</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <SectionHeading eyebrow="Why choose us" title="Reasons families choose Vidyalaya" align="center" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((w) => (
              <div key={w.title} className="rounded-xl border bg-card p-5">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon name={w.icon} className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold">{w.title}</div>
                <p className="mt-1.5 text-sm text-muted-foreground">{w.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus life */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading eyebrow="Life @ school" title="A vibrant campus, every day" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {campusLife.map((c) => (
            <div key={c.title} className="group relative aspect-[4/3] overflow-hidden rounded-xl">
              <img src={c.image} alt={c.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="text-lg font-semibold text-white">{c.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements & toppers */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <SectionHeading eyebrow="Recognition" title="Achievements & Toppers" description="Our students continue to make us proud across academics, sports and the arts." />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="grid gap-4 sm:grid-cols-2">
              {achievements.map((a) => (
                <Card key={a.title} className="overflow-hidden pt-0">
                  <img src={a.image} alt={a.title} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <div className="text-xs font-semibold text-primary">{a.category}</div>
                    <div className="mt-1 text-sm font-semibold">{a.title}</div>
                    <p className="mt-1 text-xs text-muted-foreground">{a.description}</p>
                  </div>
                </Card>
              ))}
            </div>
            <div>
              <div className="mb-3 text-sm font-semibold text-foreground">Class of 2025 · Toppers</div>
              <div className="grid gap-3 sm:grid-cols-2">
                {toppers.map((t) => (
                  <Card key={t.name} className="flex items-center gap-3 p-3">
                    <img src={t.image} alt={t.name} className="h-16 w-16 shrink-0 rounded-lg object-cover" loading="lazy" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{t.name}</div>
                      <div className="text-xs text-muted-foreground">Grade {t.grade} · {t.board}</div>
                      <div className="mt-1 text-lg font-bold text-primary">{t.score}</div>
                      <div className="text-[11px] text-muted-foreground">{t.achievement}</div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual tour */}
      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sidebar/85 to-sidebar/95" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 text-center text-white">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Virtual tour</div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Take a walk through campus</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">A 360° journey through classrooms, laboratories, sports facilities and open spaces.</p>
          <Button size="lg" className="mt-6 h-12 rounded-full px-6">
            <Play className="h-4 w-4" /> Start virtual tour
          </Button>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Gallery" title="Moments from campus" />
          <Button asChild variant="ghost"><Link to="/gallery">Open gallery <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {galleryImages.slice(0, 8).map((g, i) => (
            <img key={i} src={g.url} alt={g.alt} className="aspect-square w-full rounded-lg object-cover" loading="lazy" />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-20">
          <SectionHeading eyebrow="In their words" title="Parents, students and alumni" align="center" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="p-6">
                <div className="text-4xl leading-none text-primary/40">"</div>
                <p className="mt-2 text-sm text-foreground">{t.quote}</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={t.image} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />

      {/* Contact preview */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Get in touch" title="We would love to hear from you" description="Reach out for admissions enquiries, campus visits or any question about Vidyalaya." />
            <ul className="mt-6 space-y-3 text-sm text-foreground">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> {schoolConfig.address.line1}, {schoolConfig.address.city}, {schoolConfig.address.state} {schoolConfig.address.pincode}</li>
              <li className="flex gap-3"><Icons.Phone className="mt-0.5 h-4 w-4 text-primary" /> {schoolConfig.phone}</li>
              <li className="flex gap-3"><Icons.Mail className="mt-0.5 h-4 w-4 text-primary" /> {schoolConfig.email}</li>
              <li className="flex gap-3"><Icons.Clock className="mt-0.5 h-4 w-4 text-primary" /> {schoolConfig.workingHours}</li>
            </ul>
            <div className="mt-8">
              <Button asChild><Link to="/contact">Full contact details <ArrowRight className="h-4 w-4" /></Link></Button>
            </div>
          </div>
          <div className="aspect-video overflow-hidden rounded-xl border">
            <iframe src={schoolConfig.mapEmbed} title="Campus map" className="h-full w-full" loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
