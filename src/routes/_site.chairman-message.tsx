import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
import { leadership } from "@/data/website";

export const Route = createFileRoute("/_site/chairman-message")({
  head: () => ({ meta: [{ title: "Chairman's Message — Vidyalaya" }] }),
  component: () => {
    const p = leadership.find((l) => l.role === "Chairperson")!;
    return (
      <SimplePage title="Chairman's Message" subtitle={p.name} image={p.image}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Chairman" }]}>
        <p>{p.message}</p>
        <p>Under our stewardship, Vidyalaya continues to invest in what matters most — teachers, facilities and a school culture that celebrates every child.</p>
        <p><em>— {p.name}, Chairperson</em></p>
      </SimplePage>
    );
  },
});
