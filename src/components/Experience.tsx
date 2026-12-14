"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { experiencesData, experienceSectionTexts } from "@/data";

export default function Experience() {
  const { language } = useLanguage();
  const experiences = experiencesData[language];
  const texts = experienceSectionTexts[language];
  const highlightedExperiences = experiences.slice(0, 3);
  const previousExperiences = experiences.slice(3);

  return (
    <section
      id="experience"
      className="flex flex-col gap-10 md:gap-14 section-padding py-16 md:py-24 w-full"
    >
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold tracking-widest text-[var(--accent-cyan)] uppercase">
          {texts.label}
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.01em]">
          {texts.title}
        </h2>
        <p className="text-base md:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          {texts.description}
        </p>
      </div>

      <div className="flex flex-col gap-6 md:gap-8">
        {highlightedExperiences.map((exp) => (
          <div
            key={exp.company}
            className="flex flex-col gap-5 md:gap-6 p-5 sm:p-6 md:p-8 rounded-xl bg-[var(--bg-surface)]"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">
                  {exp.company}
                </h3>
                <p className="text-sm md:text-base text-[var(--accent-cyan)] font-mono mt-1">
                  {exp.role}
                </p>
              </div>
              <span className="font-mono text-sm text-[var(--text-tertiary)]">
                {exp.period}
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {exp.projects.map((project) => (
                <div
                  key={project.name}
                  className="flex flex-col gap-3 p-4 md:p-5 rounded-lg bg-[var(--bg-inset)]"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                    <h4 className="text-base md:text-lg font-semibold text-[var(--text-primary)]">
                      {project.name}
                    </h4>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {project.period}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="flex flex-col gap-1.5 text-sm text-[var(--text-tertiary)]">
                    {project.tasks.map((task, idx) => (
                      <li
                        key={idx}
                        className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[var(--accent-cyan)]"
                      >
                        {task}
                      </li>
                    ))}
                  </ul>
                  {project.detailSlug && (
                    <Link
                      href={`/portfolio/${project.detailSlug}`}
                      className="w-fit text-sm font-semibold text-[var(--accent-cyan)] hover:underline"
                    >
                      {language === "ko" ? "고객 PoC 사례 보기" : "View the customer PoC case study"}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {previousExperiences.length > 0 && (
          <div className="flex flex-col gap-4 rounded-xl border border-[var(--bg-inset)] p-5 sm:p-6 md:p-8">
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-bold text-[var(--text-primary)] md:text-xl">
                {language === "ko" ? "이전 경력" : "Earlier Experience"}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-tertiary)]">
                {language === "ko"
                  ? "초기 Android 제품 전체 개발과 모바일·서버 운영 경험"
                  : "Early ownership of complete Android products and mobile/server operations"}
              </p>
            </div>
            <div className="divide-y divide-[var(--bg-inset)]">
              {previousExperiences.map((exp) => (
                <div
                  key={exp.company}
                  className="grid gap-1 py-4 first:pt-2 last:pb-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] sm:items-center sm:gap-4"
                >
                  <span className="font-semibold text-[var(--text-primary)]">
                    {exp.company}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)]">
                    {exp.role}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)] sm:text-right">
                    {exp.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
