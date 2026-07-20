import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function AdmissionCTA() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
            Admissions 2026-27
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Shape your child's future with us
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 md:text-base">
            Applications are open across all grades. Join a community that puts
            character, curiosity and academic excellence at the heart of learning.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary" className="h-11 px-6">
              <Link to="/admissions/apply">
                Apply Online <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-white/40 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/contact">Schedule a Campus Visit</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
