import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
import { leadership } from "@/data/website";

const roleToSlug: Record<string, string> = {
  founder: "Founder",
  chairman: "Chairperson",
  correspondent: "Correspondent",
  principal: "Principal",
};

function buildMessagePage(slug: keyof typeof roleToSlug, title: string) {
  const person = leadership.find((l) => l.role === roleToSlug[slug]);
  return (
    <SimplePage
      title={title}
      subtitle={person?.name}
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: title }]}
      image={person?.image}
    >
      <p>{person?.message}</p>
      <p>
        Every day at Vidyalaya, we recommit ourselves to this vision. We believe education
        is not the transfer of information but the awakening of minds — and it is a
        responsibility we take seriously.
      </p>
      <p>
        We invite you to visit our campus, meet our faculty and experience the warmth of
        our community. There is no better way to know Vidyalaya than to walk our halls.
      </p>
      <p><em>— {person?.name}, {person?.role}</em></p>
    </SimplePage>
  );
}

export const Route = createFileRoute("/_site/founder-message")({
  head: () => ({ meta: [{ title: "Founder's Message — Vidyalaya" }] }),
  component: () => buildMessagePage("founder", "Founder's Message"),
});
