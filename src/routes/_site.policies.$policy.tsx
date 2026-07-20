import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
export const Route = createFileRoute("/_site/policies/$policy")({
  head: () => ({ meta: [{ title: "Policy — Vidyalaya" }] }),
  component: Comp,
});
function Comp() {
  const { policy } = Route.useParams();
  const title = policy.split("-").map((w: string) => w[0].toUpperCase() + w.slice(1)).join(" ") + " Policy";
  return (
    <SimplePage title={title}
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Policies", to: "/policies" }, { label: title }]}>
      <p>Our {title.toLowerCase()} outlines the principles and practices that guide this area of school life. The full document is available on request from the school office.</p>
    </SimplePage>
  );
}
