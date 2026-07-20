import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";

export const Route = createFileRoute("/_site/history")({
  head: () => ({
    meta: [
      { title: "Our History — Vidyalaya Public School" },
      { name: "description", content: "Four decades of educating young minds — a brief history of our school." },
    ],
  }),
  component: () => (
    <SimplePage
      title="Our History"
      subtitle="A journey of four decades in education."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, { label: "History" }]}
    >
      <p>
        Vidyalaya was founded in 1983 by Dr. R. Krishnan with a simple, powerful idea:
        that every child deserves an education that develops mind, character and heart.
        From a modest campus of 40 students, we have grown into a full K-12 CBSE school
        with over 2,400 students today.
      </p>
      <h2>Milestones</h2>
      <ul>
        <li><strong>1983</strong> — School founded with Grades 1–5.</li>
        <li><strong>1992</strong> — CBSE affiliation and expansion to Grade 10.</li>
        <li><strong>2001</strong> — Higher Secondary section launched (Science & Commerce).</li>
        <li><strong>2010</strong> — New Science, Robotics and Computer laboratories.</li>
        <li><strong>2017</strong> — Digital learning initiative across all grades.</li>
        <li><strong>2023</strong> — 40th anniversary and launch of Vidyalaya Alumni Network.</li>
      </ul>
    </SimplePage>
  ),
});
