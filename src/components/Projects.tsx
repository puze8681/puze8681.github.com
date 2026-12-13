"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./portfolio/ProjectCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { otherProjectsData } from "@/data";

export default function Projects() {
  const { language } = useLanguage();
  const isKo = language === "ko";
  const projects = otherProjectsData[language].filter((project) =>
    ["thats-one", "hufs-ai-chatbot", "raintown-coupon"].includes(project.slug),
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="flex w-full scroll-mt-20 flex-col gap-6 section-padding py-12 md:gap-8 md:py-20"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <h2 id="projects-heading" className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {isKo ? "추가 프로젝트" : "Additional Projects"}
        </h2>
        <Link
          href="/portfolio"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--accent-cyan)] hover:underline"
        >
          {isKo ? "전체 프로젝트 보기" : "Browse all projects"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} language={language} headingTag="h3" />
        ))}
      </div>
    </section>
  );
}
