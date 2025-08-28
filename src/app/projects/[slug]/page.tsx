import Link from "next/link";

type Project = {
  title: string;
  summary: string;
  tags: string[];        // chips shown under the title (no "Tech used" heading)
  bullets: string[];     // will render as an ordered list (1., 2., 3., ...)
  links?: {
    deployment?: { href: string; label?: string };
    github?: { href: string; label?: string };
  };
};

const projects: Record<string, Project> = {
  "job-networking-portal": {
    title: "Job Networking Portal",
    summary:
      "Full‑stack MERN platform for AI‑assisted skill matching, real‑time messaging, and Solana‑based payments with JWT auth and role‑based access.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT", "AI/NLP", "Solana"],
    bullets: [
      "Launched MERN app with 15+ components and served 100+ beta users, improving initial engagement by ~40%.",
      "Implemented 2 AI/NLP features to extract 10+ skills per bio, increasing match accuracy by ~40% on sample data.",
      "Integrated Solana for 100% on‑chain payments, reducing average tx time to ~2 seconds with secure ledger records.",
      "Built JWT auth and role‑based controls; structured Express routes and validation to reduce API errors.",
      "Deployed to Vercel/Render with 99% uptime and resolved 5+ CORS issues in production.",
    ],
    links: {
      deployment: {
        href: "https://rizeos-portal.vercel.app/", // TODO: replace with real live URL
        label: "Live App",
      },
      github: {
        href: "https://github.com/bhaskar747/rizeos-portal",
        label: "GitHub Repo",
      },
    },
  },

  "weather-app": {
    title: "Weather App",
    summary:
      "Interactive React weather app using OpenWeatherMap API with fast lookups for 200k+ cities and frequent refresh cadence.",
    tags: ["React", "OpenWeatherMap API", "Fetch", "CSS/Tailwind"],
    bullets: [
      "Built an interactive React app with 10+ reusable components, achieving ~98% code modularity for maintainable feature work.",
      "Integrated OpenWeatherMap API delivering real‑time data for 200,000+ cities, with ~15‑minute refresh cadence for updates.",
      "Reduced time‑to‑interactive by ~30% via memoized selectors and conditional fetches on input validity.",
      "Improved search responsiveness by ~40% using debounced requests and minimal re‑renders across 3+ core views.",
      "Achieved <200 ms median typing latency on city lookups under concurrent requests in local testing.",
      "Added error/loading fallbacks for 5+ network states, decreasing user‑visible failures to near‑zero during API hiccups.",
      "Delivered a fully responsive UI across 3 breakpoints with Lighthouse a11y ratings ≥ 95.",
    ],
    // intentionally no external links
  },

  "hr-management-system": {
    title: "HR Management System",
    summary:
      "Comprehensive HR system with Django + MongoDB (via Djongo) featuring admin/employee portals, leave management, and data seeding.",
    tags: ["Python", "Django", "MongoDB", "Djongo", "Dotenv"],
    bullets: [
      "Implemented separate auth flows for 2 roles (Admin, Employee) with session‑backed dashboards and scoped permissions.",
      "Modeled 7 core entities (Companies, Departments, Employee Grades, Employees, Addresses, Pay, Achievements) with consistent relations.",
      "Shipped a leave workflow where 11 seeded employees can submit requests and 1 admin can approve/reject in real time.",
      "Created seed_database management command that provisions 1 admin + 11 employees + full company data in <10 seconds locally.",
      "Cut initial setup time by ~90% vs manual data entry using automated seeding and migrations.",
      "Centralized sensitive config (MongoDB connection string) in .env, preventing 100% of credential leaks to VCS.",
      "Verified connectivity to MongoDB Atlas via Djongo; migrations created all collections in a single run on first boot.",
      "Standardized IDs (Admin ID: 999, Employee IDs: 1‑11) and default passwords to simplify QA login and demo flows.",
      "Reached stable local operation at http://127.0.0.1:8000/ with <1s initial page render on commodity hardware.",
      "Documented a 7‑step setup (clone → venv → install → env → migrate → seed → run) enabling new developers to start in <15 minutes.",
    ],
    links: {
      github: {
        href: "https://github.com/bhaskar747/django-hr-mongodb-project",
        label: "GitHub Repo",
      },
    },
  },
};

type Props = { params: { slug: string } };

export default function ProjectDetailPage({ params }: Props) {
  const project = projects[params.slug];

  if (!project) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-4">Project not found</h1>
        <Link href="/projects" className="text-blue-600 hover:underline">
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">{project.title}</h1>

      {/* Chips only (no "Tech used" heading) */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((t) => (
          <span key={t} className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm">
            {t}
          </span>
        ))}
      </div>

      {/* Brief */}
      <p className="text-gray-700 text-lg mb-8">{project.summary}</p>

      {/* Numbered bullets without extra numbers in strings */}
      <h2 className="text-2xl font-semibold mb-3">What this project covers</h2>
      <ol className="list-decimal pl-6 space-y-2 mb-8">
        {project.bullets.map((b, i) => (
          <li key={i} className="text-gray-700">
            {b}
          </li>
        ))}
      </ol>

      {/* Links */}
      {(project.links?.deployment || project.links?.github) && (
        <div className="flex flex-wrap gap-4">
          {project.links?.deployment && (
            <a
              href={project.links.deployment.href}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {project.links.deployment.label ?? "Live App"}
            </a>
          )}
          {project.links?.github && (
            <a
              href={project.links.github.href}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50"
            >
              {project.links.github.label ?? "GitHub Repo"}
            </a>
          )}
        </div>
      )}
    </main>
  );
}
