import { createFileRoute, notFound } from "@tanstack/react-router";
import { SimplePage } from "@/components/website/simple-page";
import { programs } from "@/data/website";

const extraStages: Record<string, { title: string; description: string; body: React.ReactNode }> = {
  departments: {
    title: "Departments",
    description: "Subject departments that shape our academic program.",
    body: (
      <>
        <p>Our teaching is organised across strong subject departments, each led by an experienced Head of Department who ensures curriculum quality, faculty development and student outcomes.</p>
        <ul>
          <li>Languages — English, Hindi, Tamil, Sanskrit, French</li>
          <li>Mathematics</li>
          <li>Sciences — Physics, Chemistry, Biology, Environmental Science</li>
          <li>Social Sciences — History, Geography, Political Science, Economics</li>
          <li>Commerce — Accountancy, Business Studies, Economics</li>
          <li>Computer Science & Information Technology</li>
          <li>Physical Education & Sports</li>
          <li>Visual & Performing Arts</li>
        </ul>
      </>
    ),
  },
  faculty: {
    title: "Our Faculty",
    description: "A team of experienced, dedicated educators.",
    body: (
      <>
        <p>Vidyalaya employs over 180 educators — post-graduates in their subject with formal teacher training. Every teacher participates in ongoing professional development, both in-house and through external partnerships.</p>
        <ul>
          <li>Average teaching experience of 12+ years</li>
          <li>1:15 teacher-to-student ratio</li>
          <li>Continuous professional development program</li>
          <li>Subject-expert mentors and pastoral tutors</li>
        </ul>
      </>
    ),
  },
  goals: {
    title: "Academic Goals",
    description: "What we want every Vidyalaya student to achieve.",
    body: (
      <>
        <p>Our academic program is anchored in a clear set of student outcomes, developed with faculty, parents and academic advisors.</p>
        <ul>
          <li>Strong foundational literacy and numeracy in the early years</li>
          <li>Deep conceptual understanding across the sciences and humanities</li>
          <li>Critical thinking, communication and collaboration skills</li>
          <li>Digital fluency and responsible use of technology</li>
          <li>Confidence in one or more languages beyond the mother tongue</li>
          <li>Preparation for national and international academic pathways</li>
        </ul>
      </>
    ),
  },
  "co-curricular": {
    title: "Co-curricular",
    description: "Beyond the classroom — where interests become passions.",
    body: (
      <>
        <p>Our co-curricular program is intentional, structured and central to school life. Every student participates weekly in at least one sport, one performing art and one club.</p>
        <ul>
          <li>Sports — cricket, basketball, football, athletics, badminton, chess, yoga</li>
          <li>Performing arts — classical music, dance, drama, choir, orchestra</li>
          <li>Visual arts — painting, sculpture, digital design, photography</li>
          <li>Clubs — robotics, coding, debate, MUN, literary, eco, community service</li>
          <li>Olympiads and inter-school competitions</li>
        </ul>
      </>
    ),
  },
  curriculum: {
    title: "Curriculum",
    description: "A modern CBSE curriculum thoughtfully enriched.",
    body: (
      <>
        <p>We follow the CBSE curriculum enriched with additional experiences that develop the whole child: coding and robotics from Grade IV, financial literacy, life skills, service learning and a strong reading program.</p>
        <ul>
          <li>Aligned with NCERT and CBSE guidelines</li>
          <li>Formative and summative assessment across the year</li>
          <li>Project-based learning and interdisciplinary units</li>
          <li>Language, arts and physical education across all grades</li>
        </ul>
      </>
    ),
  },
};

export const Route = createFileRoute("/_site/academics/$stage")({
  loader: ({ params }) => {
    const program = programs.find((p) => p.slug === params.stage);
    const extra = extraStages[params.stage];
    if (!program && !extra) throw notFound();
    return { program, extra };
  },
  head: ({ params }) => ({
    meta: [
      { title: `${params.stage} — Academics — Vidyalaya` },
    ],
  }),
  notFoundComponent: () => (
    <SimplePage title="Page not found" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Academics", to: "/academics" }]}>
      <p>The page you are looking for does not exist.</p>
    </SimplePage>
  ),
  component: StagePage,
});

function StagePage() {
  const { program, extra } = Route.useLoaderData();
  if (program) {
    return (
      <SimplePage
        title={program.title}
        subtitle={`${program.grade} · ${program.description}`}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Academics", to: "/academics" }, { label: program.title }]}
        image={program.image}
      >
        <h2>Overview</h2>
        <p>The {program.title} program at Vidyalaya is designed for students in {program.grade}. {program.description}</p>
        <h2>Curriculum highlights</h2>
        <ul>
          <li>Structured, inquiry-based lessons across core subjects</li>
          <li>Small class sizes with individual attention</li>
          <li>Integrated sports, arts and life-skills program</li>
          <li>Regular assessment with meaningful feedback to families</li>
          <li>Digital learning tools embedded thoughtfully in every classroom</li>
        </ul>
        <h2>A day in the life</h2>
        <p>Students move through a balanced day of academics, physical activity, arts and time for personal reflection. Mentor time each morning helps set intentions; end-of-day reflection helps consolidate learning.</p>
      </SimplePage>
    );
  }
  return (
    <SimplePage title={extra!.title} subtitle={extra!.description}
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Academics", to: "/academics" }, { label: extra!.title }]}>
      {extra!.body}
    </SimplePage>
  );
}
