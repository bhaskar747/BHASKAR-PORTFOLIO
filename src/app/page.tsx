"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";
import ParticlesBG from "@/components/ParticlesBG";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
     <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
  
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              {/* Avatar */}
              <div className="mx-auto h-40 w-40 md:h-48 md:w-48 relative">
                <Image
                  src="/images/headshots/bhaskarp.jpg"
                  alt="Bhaskar Reddy headshot"
                  fill
                  sizes="(max-width: 768px) 160px, 192px"
                  className="rounded-full object-cover ring-2 ring-gray-200"
                  priority
                />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-block"
              >
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                  Full-Stack Developer
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                  Bhaskar Reddy
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                <span className="font-semibold">Full‑stack engineer</span> crafting <span className="font-bold">MERN</span> and <span className="font-bold">Django</span> Products with <span className="font-semibold">AI insights</span> and <span className="font-semibold">blockchain rails</span>.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="/projects"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                View Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              {/* Resume from public folder */}
              <a
                href="/Bhaskar-Reddy.pdf"
                target="_blank"
                rel="noopener"
                download
                className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                <Download className="mr-2 h-5 w-5" />
                Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex justify-center space-x-6 pt-8"
            >
              <a
                href="https://github.com/bhaskar747"
                target="_blank"
                rel="noopener"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>

              <Link
                href="https://linkedin.com/in/bhaskarreddychinthakunta"
                target="_blank"
                rel="noopener"
                prefetch={false}
                className="text-gray-600 hover:text-blue-600"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </Link>

              <Link
                href="mailto:c.bhaskarreddy03@gmail.com"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <AnimatedSection>
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-blue-600">20+</div>
                <div className="text-gray-600">React Components</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-blue-600">15+</div>
                <div className="text-gray-600">API Endpoints</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-blue-600">92%</div>
                <div className="text-gray-600">NLP Accuracy</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-blue-600">99%</div>
                <div className="text-gray-600">Uptime</div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Skills */}
      <AnimatedSection>
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-4xl font-bold">Skills</h2>
              <p className="text-lg text-gray-600">
                A categorized overview of core technologies used across projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Frontend */}
              <div className="rounded-xl border bg-white p-6">
                <h3 className="text-xl font-semibold mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React.js",
                    "HTML5",
                    "CSS3",
                    "Tailwind CSS",
                    "Bootstrap",
                    "Responsive Design",
                  ].map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div className="rounded-xl border bg-white p-6">
                <h3 className="text-xl font-semibold mb-4">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Node.js",
                    "Express.js",
                    "Django",
                    "RESTful API",
                    "JWT",
                  ].map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Databases */}
              <div className="rounded-xl border bg-white p-6">
                <h3 className="text-xl font-semibold mb-4">Databases</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "MongoDB",
                    "MongoDB Atlas",
                    "Mongoose",
                    "SQL (basics)",
                  ].map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cloud & DevOps */}
              <div className="rounded-xl border bg-white p-6">
                <h3 className="text-xl font-semibold mb-4">Cloud & DevOps</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Vercel",
                    "CI/CD",
                    "Git & GitHub",
                    "NPM",
                    "Cloud Computing (basics)",
                  ].map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Data, AI & Web3 */}
              <div className="rounded-xl border bg-white p-6">
                <h3 className="text-xl font-semibold mb-4">Data, AI & Web3</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "NLP",
                    "API Testing",
                    "Solana Blockchain",
                    "Web3 (basics)",
                  ].map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages & Tools */}
              <div className="rounded-xl border bg-white p-6">
                <h3 className="text-xl font-semibold mb-4">Languages & Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "JavaScript",
                    "Visual Studio Code",
                  ].map((s) => (
                    <span key={s} className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Featured Projects */}
      <AnimatedSection>
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl font-bold">Featured Projects</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                A selection of projects showcasing my expertise in full-stack development, AI integration, and blockchain technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProjectCard
                title="Job Networking Portal"
                summary="MERN stack application with AI-powered skill matching and Solana blockchain integration."
                tags={["React", "Node.js", "MongoDB", "AI/NLP", "Solana"]}
                href="/projects/job-networking-portal"
                lottieSrc="/lottie/job.json"
              />

              <ProjectCard
                title="Weather App"
                summary="Interactive weather forecasting application with 200,000+ cities support and real-time updates."
                tags={["React", "API", "CSS"]}
                href="/projects/weather-app"
                lottieSrc="/lottie/weather.json"
              />

              <ProjectCard
                title="HR Management System"
                summary="Full-stack HR system with Django backend, MongoDB database, and automated data seeding."
                tags={["Django", "MongoDB", "Python"]}
                href="/projects/hr-management-system"
                lottieSrc="/lottie/hr.json"
              />
            </div>

            <div className="text-center mt-12">
              <Link
                href="/projects"
                className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
}
