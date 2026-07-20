import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
import { DEFAULT_TENANT as schoolConfig } from "@/config/tenants";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: `About Us — ${schoolConfig.name}` },
      { name: "description", content: `Learn about ${schoolConfig.name}, our history, values and the community that shapes our students.` },
      { property: "og:title", content: `About ${schoolConfig.name}` },
      { property: "og:description", content: "Four decades of academic excellence, character and community." },
    ],
  }),
  component: () => (
    <SimplePage
      title="About Our School"
      subtitle="Four decades of academic excellence, character and community."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      image="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=80"
    >
      <p>
        {schoolConfig.name} is a CBSE-affiliated K-12 school located in {schoolConfig.address.city}, {schoolConfig.address.state}. Established over four decades ago, we have grown into a vibrant community of learners, educators and parents committed to holistic education.
      </p>
      <h2>Our purpose</h2>
      <p>
        We prepare young people for a rapidly changing world by grounding them in strong values, rigorous academics and a spirit of inquiry. Every classroom is designed to encourage questions, collaboration and the courage to try.
      </p>
      <h2>What sets us apart</h2>
      <ul>
        <li>Small mentor groups — every student is known personally.</li>
        <li>Curriculum enriched with STEM, arts, sports and service learning.</li>
        <li>Modern infrastructure including labs, library, sports and creative arts facilities.</li>
        <li>A dedicated faculty of over {schoolConfig.stats.faculty} educators.</li>
        <li>Strong parent partnership through regular communication and PTA involvement.</li>
      </ul>
      <h2>Our community</h2>
      <p>
        Over {schoolConfig.stats.alumni.toLocaleString()}+ alumni in universities and careers across India and the world — from medicine and engineering to the arts, entrepreneurship and public service.
      </p>
    </SimplePage>
  ),
});
