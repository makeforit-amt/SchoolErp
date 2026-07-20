import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroSlides } from "@/data/website";
import { cn } from "@/lib/utils";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6500);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      className="relative isolate overflow-hidden bg-sidebar text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="relative h-[380px] sm:h-[440px] md:h-[520px] lg:h-[600px]">
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
            aria-hidden={i !== index}
          >
            <img
              src={slide.image}
              alt=""
              className="h-full w-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sidebar/95 via-sidebar/70 to-sidebar/10" />
            <div className="relative mx-auto flex h-full max-w-7xl items-center px-4">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
                  {slide.eyebrow}
                </div>
                <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">
                  {slide.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg" className="h-11 px-6">
                    <Link to={slide.primary.to}>{slide.primary.label}</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-11 border-white/30 bg-white/5 px-6 text-white backdrop-blur hover:bg-white/10 hover:text-white"
                  >
                    <Link to={slide.secondary.to}>{slide.secondary.label}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls — sit above the quick-access strip overlap */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:bottom-6">
        <div className="pointer-events-auto contents">
        <div className="flex gap-1.5">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-8 bg-white" : "w-4 bg-white/40 hover:bg-white/60",
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            size="icon"
            variant="outline"
            aria-label="Previous slide"
            onClick={() => setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length)}
            className="h-10 w-10 border-white/25 bg-white/5 text-white backdrop-blur hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            aria-label="Next slide"
            onClick={() => setIndex((i) => (i + 1) % heroSlides.length)}
            className="h-10 w-10 border-white/25 bg-white/5 text-white backdrop-blur hover:bg-white/10 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        </div>
      </div>
    </section>
  );
}
