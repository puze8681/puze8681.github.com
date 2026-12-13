"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { educationData } from "@/data";

export default function About() {
  const { language } = useLanguage();
  const education = educationData[language];

  return (
    <section
      id="about"
      aria-labelledby="education-heading"
      className="flex w-full flex-col gap-5 section-padding py-12 md:gap-7 md:py-16"
    >
      <h2 id="education-heading" className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
        {language === "ko" ? "학력 및 수료" : "Education and Training"}
      </h2>
      <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-3">
        {education.map((item) => (
          <li key={item.name} className="flex flex-col gap-1 border-t border-[var(--bg-inset)] pt-4">
            <h3 className="font-semibold text-[var(--text-primary)]">{item.name}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{item.major}</p>
            <p className="text-xs text-[var(--text-muted)]">{item.period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
