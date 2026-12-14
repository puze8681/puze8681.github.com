"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { profile, recruitingProfile } from "@/data/profile";
import ResumeDownloadButton from "./resume/DownloadButton";
import PortfolioDownloadButton from "./resume/PortfolioDownloadButton";
import ImpactCareerDownloadButton from "./resume/ImpactCareerDownloadButton";

export default function Hero() {
  const { t, language } = useLanguage();
  const copy = recruitingProfile[language];
  const [currentProfile, setCurrentProfile] = useState<1 | 2>(1);

  const toggleProfile = () => {
    setCurrentProfile((prev) => (prev === 1 ? 2 : 1));
  };

  const showProfile2 = currentProfile === 2;

  return (
    <section className="flex w-full flex-col items-start gap-8 section-padding py-8 sm:py-12 lg:flex-row lg:items-center lg:gap-14 lg:py-16">
      <div className="flex w-full min-w-0 flex-1 flex-col gap-4 md:gap-5">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-[-0.01em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {profile.name[language]}
          </h1>
          <p className="text-lg font-semibold leading-snug text-[var(--accent-cyan)] sm:text-xl">
            {copy.headline}
          </p>
        </div>
        <div className="flex max-w-2xl flex-col gap-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <p>{copy.currentRole}</p>
          <p>{copy.focus}</p>
        </div>
        <ul className="flex max-w-2xl flex-col gap-2 border-y border-[var(--bg-inset)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {copy.highlights.map(([company, result]) => (
            <li key={company} className="grid gap-x-3 gap-y-0.5 sm:grid-cols-[7rem_1fr]">
              <strong className="font-semibold text-[var(--text-primary)]">{company}</strong>
              <span>{result}</span>
            </li>
          ))}
        </ul>
        <div className="flex max-w-2xl flex-wrap gap-2 sm:gap-3">
          <a
            href="#selected-work"
            className="flex min-h-11 items-center justify-center px-4 py-2.5 sm:px-6 rounded-lg bg-[var(--accent-cyan)] font-mono text-sm md:text-base font-semibold text-[var(--bg-primary)] hover:opacity-90 transition-opacity text-center"
          >
            {t("hero.cta.projects")} &rarr;
          </a>
          <ResumeDownloadButton
            variant="secondary"
            className="min-h-11 justify-center px-4 py-2.5 sm:px-6 font-mono text-sm md:text-base"
          />
        </div>
        <div
          className="flex max-w-2xl flex-wrap items-center gap-x-2 sm:gap-x-4"
          role="group"
          aria-label={
            language === "ko"
              ? "문서 다운로드 및 연락"
              : "Document downloads and contact"
          }
        >
          <ImpactCareerDownloadButton className="min-h-11 whitespace-nowrap border-0 bg-transparent text-center font-mono text-xs text-[var(--text-tertiary)] hover:bg-transparent hover:text-[var(--accent-cyan)] md:text-sm" />
          <PortfolioDownloadButton
            variant="secondary"
            className="min-h-11 whitespace-nowrap border-0 bg-transparent text-center font-mono text-xs text-[var(--text-tertiary)] hover:bg-transparent hover:text-[var(--accent-cyan)] md:text-sm"
          />
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center whitespace-nowrap px-4 py-2 font-mono text-xs text-[var(--text-tertiary)] transition-colors hover:text-[var(--accent-cyan)] md:text-sm"
          >
            {t("hero.cta.contact")}
          </a>
        </div>
      </div>

      {/* Profile Image */}
      <button
        type="button"
        onClick={toggleProfile}
        className="relative hidden h-48 w-48 shrink-0 lg:block cursor-pointer overflow-hidden rounded-full border-4 border-[var(--accent-cyan)]/20 bg-[var(--bg-surface)] transition-all duration-300 hover:scale-105 hover:border-[var(--accent-cyan)]/40 xl:h-64 xl:w-64"
        aria-label={
          language === "ko" ? "프로필 사진 전환" : "Switch profile photo"
        }
      >
        <Image
          src={
            showProfile2
              ? "/images/profile/profile2.webp"
              : "/images/profile/profile1.webp"
          }
          alt={
            language === "ko"
              ? "박태준 프로필 사진"
              : "Profile photo of Taejun Park"
          }
          fill
          className="object-cover"
          priority={!showProfile2}
          sizes="(min-width: 1280px) 256px, 192px"
        />
      </button>
    </section>
  );
}
