import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/vision-mission")({
  head: () => ({
    meta: [
      { title: "Vision & Mission — Vidyalaya" },
      { name: "description", content: "Our vision, mission and guiding values." },
    ],
  }),
  component: () => (
    <SimplePage
      title="Vision & Mission"
      subtitle="The ideas that guide our school every day."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "Vision & Mission" }]}
    >
      <h2>Our Vision</h2>
      <p>To nurture confident, compassionate and capable young people who lead lives of purpose and contribute meaningfully to society.</p>
      <h2>Our Mission</h2>
      <ul>
        <li>Deliver a rigorous, values-based CBSE education.</li>
        <li>Foster curiosity, creativity and independent thinking.</li>
        <li>Develop character through service, sports and the arts.</li>
        <li>Partner with parents to raise well-rounded young people.</li>
      </ul>
      <h2>Our Values</h2>
      <ul>
        <li><strong>Excellence</strong> — the pursuit of one's personal best.</li>
        <li><strong>Integrity</strong> — honesty and moral courage.</li>
        <li><strong>Empathy</strong> — respect and care for others.</li>
        <li><strong>Curiosity</strong> — a lifelong love of learning.</li>
        <li><strong>Service</strong> — responsibility to community.</li>
      </ul>
    </SimplePage>
  ),
});
