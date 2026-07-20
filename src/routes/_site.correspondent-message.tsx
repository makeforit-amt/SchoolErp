import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
import { leadership } from "@/data/website";

export const Route = createFileRoute("/_site/correspondent-message")({
  head: () => ({ meta: [{ title: "Correspondent's Message — Vidyalaya" }] }),
  component: () => {
    const p = leadership.find((l) => l.role === "Correspondent")!;
    return (
      <SimplePage title="Correspondent's Message" subtitle={p.name} image={p.image}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Correspondent" }]}>
        <p>{p.message}</p>
        <p>Our commitment is unwavering — a safe, secure and stimulating environment where every child can grow into the best version of themselves.</p>
        <p><em>— {p.name}, Correspondent</em></p>
      </SimplePage>
    );
  },
});
