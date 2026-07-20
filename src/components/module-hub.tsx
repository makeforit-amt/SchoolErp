import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";

export type HubTile = {
  label: string;
  description?: string;
  to?: string;
  badge?: string;
  count?: string | number;
};

export type HubSection = {
  title: string;
  description?: string;
  tiles: HubTile[];
};

export function ModuleHub({
  title,
  description,
  sections,
  actions,
  kpis,
}: {
  title: string;
  description: string;
  sections: HubSection[];
  actions?: ReactNode;
  kpis?: { label: string; value: string | number; hint?: string }[];
}) {
  return (
    <div>
      <PageHeader title={title} description={description} actions={actions} />

      {kpis ? (
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <Card key={k.label}>
              <CardContent className="p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {k.label}
                </p>
                <p className="mt-2 text-2xl font-semibold">{k.value}</p>
                {k.hint ? <p className="mt-1 text-xs text-muted-foreground">{k.hint}</p> : null}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      <div className="space-y-6">
        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-primary" />
                {section.title}
              </CardTitle>
              {section.description ? (
                <p className="text-xs text-muted-foreground">{section.description}</p>
              ) : null}
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {section.tiles.map((t) => {
                  const inner = (
                    <div className="group flex h-full items-start justify-between rounded-md border p-3 transition-colors hover:border-primary/40 hover:bg-accent/40">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-semibold">{t.label}</div>
                          {t.badge ? (
                            <Badge variant="outline" className="text-[10px]">
                              {t.badge}
                            </Badge>
                          ) : null}
                        </div>
                        {t.description ? (
                          <div className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                            {t.description}
                          </div>
                        ) : null}
                        {t.count !== undefined ? (
                          <div className="mt-1 text-xs font-medium text-primary">{t.count}</div>
                        ) : null}
                      </div>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </div>
                  );
                  return t.to ? (
                    <Link key={t.label} to={t.to}>
                      {inner}
                    </Link>
                  ) : (
                    <div key={t.label} className="opacity-80">
                      {inner}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
