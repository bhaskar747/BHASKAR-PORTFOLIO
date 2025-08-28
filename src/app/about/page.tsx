import Image from "next/image";

export const metadata = {
  title: "About | Bhaskar Reddy",
  description:
    "About Bhaskar Reddy — Full‑stack engineer crafting MERN and Django products with AI insights and blockchain rails.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16">
      {/* Header */}
      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">About</h1>
        <p className="mt-3 text-lg md:text-xl text-gray-700">
          Full‑stack engineer delivering production‑ready MERN and Django products, augmented with
          AI/NLP features and secure Web3 rails where they add real value.
        </p>
      </header>

      {/* Top section: headshot + summary */}
      <section className="grid gap-8 md:grid-cols-[280px,1fr] items-start">
        {/* Headshot */}
        <div className="relative h-64 w-64 mx-auto md:mx-0">
          <Image
            src="/images/headshots/bhaskarp.jpg"
            alt="Bhaskar Reddy"
            fill
            sizes="(max-width: 768px) 256px, 256px"
            className="rounded-2xl object-cover shadow-xl ring-2 ring-gray-200"
            priority
          />
        </div>

        {/* Summary + focus */}
        <div className="space-y-6">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-2">Bio</h2>
            <p className="text-gray-700 leading-7">
              Builder at heart with experience across React/Node and Django backends, JWT‑secured
              APIs, and robust data models on MongoDB Atlas. Enjoys improving real features—
              skill matching with NLP, fast UI patterns with Tailwind, and pragmatic deployments on
              Vercel—with an eye for reliability and DX.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-3">Focus areas</h2>
            <ul className="grid gap-2 md:grid-cols-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500" />
                Scalable frontends (React, Next.js) with clean component design
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500" />
                API design with Node/Express and Django, JWT auth, role‑based access
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500" />
                MongoDB Atlas data modeling and performance‑minded queries
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500" />
                AI/NLP features for matching, extraction, and scoring
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skill matrix */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Frontend */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Frontend</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "React.js",
                "Next.js",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Bootstrap",
                "Responsive Design",
              ].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Backend</h3>
            <div className="flex flex-wrap gap-2">
              {["Node.js", "Express.js", "Django", "RESTful API", "JWT"].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Databases */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Databases</h3>
            <div className="flex flex-wrap gap-2">
              {["MongoDB", "MongoDB Atlas", "Mongoose", "SQL (basics)"].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Cloud & DevOps */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Cloud & DevOps</h3>
            <div className="flex flex-wrap gap-2">
              {["Vercel", "CI/CD", "Git & GitHub", "NPM", "Cloud Computing (basics)"].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Data, AI & Web3 */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Data, AI & Web3</h3>
            <div className="flex flex-wrap gap-2">
              {["NLP", "API Testing", "Solana Blockchain", "Web3 (basics)"].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Languages & Tools */}
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Languages & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {["Python", "JavaScript", "Visual Studio Code"].map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Highlights</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li>Full MERN and Django builds with JWT security and role‑based access</li>
              <li>Deployed and monitored apps (Vercel), with CI/CD and environment management</li>
              <li>AI/NLP features for skills extraction and matching; practical Web3 integrations</li>
            </ul>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li>MongoDB Atlas data modeling; clean REST endpoints and validation</li>
              <li>Reusable React patterns, Tailwind‑first UI, and accessibility‑minded layouts</li>
              <li>Strong collaboration, documentation, and measurable delivery focus</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
