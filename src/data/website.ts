// Data-driven website content. Swap for CMS later.

export const announcements = [
  "Admissions open for Academic Year 2026-27 — Apply online today.",
  "Annual Sports Day scheduled for 15 January 2026.",
  "Congratulations to our Class XII toppers — 100% Board Results!",
  "Parent-Teacher Meeting for Grades VI-X on 20 December 2025.",
];

export type HeroSlide = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
};

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "Since 1983",
    title: "A tradition of academic excellence",
    description:
      "Four decades of nurturing curious minds, confident hearts and future-ready leaders — rooted in Indian values, open to the world.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=80",
    primary: { label: "Explore academics", to: "/academics" },
    secondary: { label: "Apply online", to: "/admissions/apply" },
  },
  {
    eyebrow: "Admissions 2026-27",
    title: "Shape your child's future with us",
    description:
      "A holistic learning environment where every student is known, mentored and celebrated. Applications for the new academic year are open.",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80",
    primary: { label: "Apply online", to: "/admissions/apply" },
    secondary: { label: "Admission process", to: "/admissions/process" },
  },
  {
    eyebrow: "Beyond the classroom",
    title: "Sports, arts and holistic growth",
    description:
      "From robotics and debate to athletics and classical arts — students discover their passions and lead with confidence.",
    image:
      "https://images.unsplash.com/photo-1526976668912-1a811878dd37?auto=format&fit=crop&w=2000&q=80",
    primary: { label: "Campus life", to: "/campus-life" },
    secondary: { label: "Book a campus visit", to: "/contact" },
  },
];

export const quickLinks = [
  { label: "Online Admission", to: "/admissions/apply", icon: "GraduationCap" },
  { label: "Fee Structure", to: "/admissions/fee-structure", icon: "Receipt" },
  { label: "Circulars", to: "/circulars", icon: "FileText" },
  { label: "Results", to: "/achievements", icon: "Award" },
  { label: "Transport", to: "/transport", icon: "Bus" },
  { label: "ERP Login", to: "/login", icon: "LogIn" },
] as const;

export const programs = [
  {
    slug: "balvatika",
    title: "Balvatika",
    grade: "Ages 3–6",
    description:
      "A joyful foundation of play-based learning, curiosity and confidence in a safe, nurturing environment.",
    image:
      "https://images.unsplash.com/photo-1587653263995-422546a7a569?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "primary",
    title: "Primary School",
    grade: "Grades I–V",
    description:
      "Strong foundations in language, mathematics, science and the arts through inquiry-driven classrooms.",
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "middle-school",
    title: "Middle School",
    grade: "Grades VI–VIII",
    description:
      "A rich, integrated curriculum that develops critical thinking, collaboration and personal responsibility.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "high-school",
    title: "High School",
    grade: "Grades IX–X",
    description:
      "Rigorous CBSE academics paired with mentorship, career discovery and leadership opportunities.",
    image:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "higher-secondary",
    title: "Higher Secondary",
    grade: "Grades XI–XII",
    description:
      "Science, Commerce and Humanities streams — with strong college counselling and competitive exam support.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "co-curricular",
    title: "Co-curricular",
    grade: "All Grades",
    description:
      "Clubs, athletics, performing arts, service learning and Olympiads that shape well-rounded students.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
  },
] as const;

export const leadership = [
  {
    name: "Dr. R. Krishnan",
    role: "Founder",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    message:
      "Education must free the mind, strengthen character, and prepare young people to serve their communities with humility and courage.",
  },
  {
    name: "Mrs. Meera Ramanathan",
    role: "Chairperson",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    message:
      "Every child arrives with a unique story. Our role is to listen deeply, teach thoughtfully, and let each one flourish.",
  },
  {
    name: "Mr. S. Arunachalam",
    role: "Correspondent",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    message:
      "We are custodians of a trust — parents entrust us with their children's minds and futures. That responsibility guides every decision we make.",
  },
  {
    name: "Dr. Anjali Prasad",
    role: "Principal",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    message:
      "Our classrooms are places of wonder. We teach students not what to think, but how to think — with rigor, empathy and joy.",
  },
] as const;

export const whyChooseUs = [
  { title: "Experienced Faculty", description: "Mentors with deep subject expertise and a passion for teaching.", icon: "Users" },
  { title: "Academic Excellence", description: "Consistent top results in CBSE Board and national olympiads.", icon: "Trophy" },
  { title: "Safe Campus", description: "Secure, monitored campus with CCTV, trained staff and clear protocols.", icon: "ShieldCheck" },
  { title: "Modern Laboratories", description: "Well-equipped Science, Computer, Robotics and Language labs.", icon: "FlaskConical" },
  { title: "Digital Learning", description: "Smart classrooms and a blended learning platform for every grade.", icon: "Monitor" },
  { title: "Sports Excellence", description: "Athletic tracks, indoor courts and coaching across 20+ disciplines.", icon: "Dumbbell" },
  { title: "Performing Arts", description: "Classical music, dance, theatre and visual arts as core to school life.", icon: "Music" },
  { title: "Student Support", description: "Counselling, learning support and mentorship for every student.", icon: "HeartHandshake" },
] as const;

export const campusLife = [
  { title: "Sports", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80" },
  { title: "Performing Arts", image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80" },
  { title: "Student Clubs", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" },
  { title: "Community Service", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80" },
  { title: "Science Labs", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80" },
  { title: "Digital Library", image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80" },
] as const;

export const achievements = [
  { title: "Top CBSE Result 2025", description: "100% pass rate with 42 students above 95% aggregate.", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80", category: "Academic" },
  { title: "National Robotics Champions", description: "Team Vidyalaya wins gold at the National Robotics Olympiad.", image: "https://images.unsplash.com/photo-1581091012184-5c8c1d7d8d1d?auto=format&fit=crop&w=1200&q=80", category: "STEM" },
  { title: "State Basketball Winners", description: "U-17 boys clinch the state basketball championship.", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80", category: "Sports" },
  { title: "Bharatanatyam Excellence", description: "Cultural troupe recognised at the National Youth Festival.", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80", category: "Cultural" },
] as const;

export const toppers = [
  { name: "Aarav Sharma", grade: "XII", year: "2025", score: "99.2%", achievement: "State topper — Science", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=600&q=80", board: "CBSE" },
  { name: "Divya Balakrishnan", grade: "XII", year: "2025", score: "98.8%", achievement: "Commerce topper", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80", board: "CBSE" },
  { name: "Rohan Iyer", grade: "X", year: "2025", score: "98.6%", achievement: "Perfect score in Mathematics", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80", board: "CBSE" },
  { name: "Sneha Menon", grade: "XII", year: "2025", score: "98.4%", achievement: "Humanities topper", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80", board: "CBSE" },
] as const;

export const news = [
  { slug: "annual-day-2025", title: "Annual Day celebrates 42 years of Vidyalaya", date: "12 Dec 2025", category: "Events", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80", excerpt: "A vibrant evening of music, dance and student achievements marks four decades of Vidyalaya." },
  { slug: "robotics-gold", title: "Team wins gold at National Robotics Olympiad", date: "28 Nov 2025", category: "STEM", image: "https://images.unsplash.com/photo-1581091012184-5c8c1d7d8d1d?auto=format&fit=crop&w=1200&q=80", excerpt: "Our high-school robotics team brings home the national gold medal." },
  { slug: "green-campus", title: "Vidyalaya recognised as a Green Campus", date: "10 Nov 2025", category: "Sustainability", image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1200&q=80", excerpt: "Recognised by the state environment board for sustainable practices across campus." },
  { slug: "coding-club", title: "Coding Club launches AI mentorship program", date: "25 Oct 2025", category: "Academic", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80", excerpt: "Students collaborate with industry mentors on real-world AI projects." },
] as const;

export const events = [
  { title: "Annual Sports Day", date: "15 Jan 2026", time: "8:00 AM", venue: "Main Athletics Ground", description: "Inter-house competitions, track events, and cultural performances." },
  { title: "Science & Innovation Fair", date: "05 Feb 2026", time: "9:30 AM", venue: "Science Block", description: "Student-led exhibits in physics, chemistry, biology and robotics." },
  { title: "Parent-Teacher Meeting", date: "20 Dec 2025", time: "9:00 AM", venue: "Respective Classrooms", description: "Grades VI-X — discuss progress with subject teachers." },
  { title: "Founder's Day", date: "12 Mar 2026", time: "5:00 PM", venue: "Open Air Theatre", description: "A tribute to our founder with student performances and awards." },
] as const;

export const galleryImages = [
  { url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80", category: "Campus", alt: "Classroom" },
  { url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80", category: "Academic", alt: "Students studying" },
  { url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80", category: "Sports", alt: "Sports day" },
  { url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80", category: "Cultural", alt: "Cultural performance" },
  { url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80", category: "Events", alt: "Annual day" },
  { url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80", category: "Achievements", alt: "Awards ceremony" },
  { url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80", category: "Campus", alt: "Science lab" },
  { url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80", category: "Campus", alt: "Library" },
  { url: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80", category: "Sports", alt: "Basketball" },
  { url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80", category: "Cultural", alt: "Dance performance" },
  { url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80", category: "Academic", alt: "Student club" },
  { url: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1200&q=80", category: "Campus", alt: "Green campus" },
] as const;

export const galleryCategories = ["All", "Campus", "Academic", "Sports", "Cultural", "Events", "Achievements"] as const;

export const testimonials = [
  { name: "Priya & Arjun Nair", role: "Parents · Grade VIII", quote: "The teachers know our son as an individual. He has grown in confidence, curiosity and kindness.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Karthik Raman", role: "Alumnus · Batch of 2018", quote: "Vidyalaya taught me how to learn. I still draw on those lessons in medical school every single day.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
  { name: "Ananya Krishnan", role: "Student · Grade XII", quote: "From robotics club to Bharatanatyam, I've discovered so many parts of myself here.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" },
] as const;
