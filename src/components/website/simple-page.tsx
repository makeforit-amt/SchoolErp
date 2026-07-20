import type { ReactNode } from "react";
import { PageHero } from "@/components/website/page-hero";
import { AdmissionCTA } from "@/components/website/admission-cta";

export function SimplePage({
  title,
  subtitle,
  image,
  breadcrumbs,
  children,
  cta = true,
  wide = false,
}: {
  title: string;
  subtitle?: string;
  image?: string;
  breadcrumbs?: { label: string; to?: string }[];
  children: ReactNode;
  cta?: boolean;
  wide?: boolean;
}) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} image={image} breadcrumbs={breadcrumbs} />
      <section className={`mx-auto ${wide ? "max-w-7xl" : "max-w-4xl"} px-4 py-16`}>
        <div className="space-y-6 text-[15px] leading-relaxed text-foreground/85 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline">
          {children}
        </div>
      </section>
      {cta && <AdmissionCTA />}
    </>
  );
}
