import { useEffect, useRef, useState } from "react";
import { useTenant } from "@/lib/tenant-context";

const items = [
  { label: "Years of Excellence", key: "yearsOfExcellence", suffix: "+" },
  { label: "Students", key: "students", suffix: "+" },
  { label: "Faculty & Staff", key: "faculty", suffix: "+" },
  { label: "Alumni Worldwide", key: "alumni", suffix: "+" },
  { label: "Board Result", key: "boardResults", suffix: "%" },
  { label: "Recognitions", key: "achievements", suffix: "+" },
] as const;

export function StatsSection() {
  const tenant = useTenant();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <section ref={ref} className="border-y border-border/60 bg-muted/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-14 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((it) => (
          <div key={it.key} className="text-center">
            <div className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
              <Counter target={tenant.stats[it.key]} run={visible} />
              {it.suffix}
            </div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {it.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Counter({ target, run }: { target: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    const dur = 1400;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return <>{n.toLocaleString()}</>;
}
