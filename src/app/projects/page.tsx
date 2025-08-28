import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    slug: "job-networking-portal",
    title: "Job Networking Portal",
    summary: "MERN app with AI skill matching and Solana integration.",
    tags: ["React", "Node.js", "MongoDB", "AI/NLP", "Solana"],
    lottieSrc: "/lottie/job.json",
  },
  {
    slug: "weather-app",
    title: "Weather App",
    summary: "Real‑time weather with 200k+ cities and clean UI.",
    tags: ["React", "API", "Tailwind"],
    lottieSrc: "/lottie/weather.json",
  },
  {
    slug: "hr-management-system",
    title: "HR Management System",
    summary: "Django backend with MongoDB and automated seeding.",
    tags: ["Django", "MongoDB", "Python"],
    lottieSrc: "/lottie/hr.json",
  },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold">Projects</h1>
      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <ProjectCard
            key={p.slug}
            title={p.title}
            summary={p.summary}
            tags={p.tags}
            href={`/projects/${p.slug}`}
            lottieSrc={p.lottieSrc}
          />
        ))}
      </section>
    </main>
  );
}
