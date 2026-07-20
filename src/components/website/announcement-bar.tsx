import { announcements } from "@/data/website";
import { Megaphone } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="relative overflow-hidden border-b border-primary/20 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-xs">
        <span className="flex shrink-0 items-center gap-1.5 font-semibold uppercase tracking-wider">
          <Megaphone className="h-3.5 w-3.5" />
          Latest
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex gap-12 whitespace-nowrap animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:whitespace-normal">
            {[...announcements, ...announcements].map((a, i) => (
              <span key={i} className="opacity-90">
                • {a}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  );
}
