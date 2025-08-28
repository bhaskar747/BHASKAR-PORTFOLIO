"use client";

import Link from "next/link";
import LottieFromPublic from "@/components/LottieFromPublic";

type Props = {
  title: string;
  summary: string;
  tags?: string[];
  href: string;
  lottieSrc: string; // e.g., "/lottie/job.json"
};

export default function ProjectCard({ title, summary, tags = [], href, lottieSrc }: Props) {
  return (
    <article className="group rounded-xl border bg-white overflow-hidden shadow-sm hover:shadow-md transition-all">
      <div className="relative h-40 bg-gray-50">
        <LottieFromPublic src={lottieSrc} className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 text-gray-600">{summary}</p>

        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span key={t} className="px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-800">
                {t}
              </span>
            ))}
          </div>
        )}

        <Link href={href} className="mt-4 inline-block text-blue-600 group-hover:text-blue-700 font-medium">
          View details →
        </Link>
      </div>
    </article>
  );
}
