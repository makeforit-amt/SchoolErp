import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
import { leadership } from "@/data/website";

export const Route = createFileRoute("/_site/principal-message")({
  head: () => ({ meta: [{ title: "Principal's Message — Vidyalaya" }] }),
  component: () => {
    const p = leadership.find((l) => l.role === "Principal")!;
    return (
      <SimplePage title="Principal's Message" subtitle={p.name} image={p.image}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Principal" }]}>
        <p>{p.message}</p>
        <p>Walk into any Vidyalaya classroom and you'll hear questions, laughter and the hum of learning. That energy — curious, kind and rigorous — is the heart of our school.</p>
        <p><em>— {p.name}, Principal</em></p>
      </SimplePage>
    );
  },
});
