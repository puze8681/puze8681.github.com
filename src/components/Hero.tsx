"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import ResumeDownloadButton from "./resume/DownloadButton";
import PortfolioDownloadButton from "./resume/PortfolioDownloadButton";
import ImpactCareerDownloadButton from "./resume/ImpactCareerDownloadButton";

export default function Hero() {
  const { t, language } = useLanguage();
  const [currentProfile, setCurrentProfile] = useState<1 | 2>(1);

  const toggleProfile = () => {
    setCurrentProfile((prev) => (prev === 1 ? 2 : 1));
  };

  const showProfile2 = currentProfile === 2;

  return (
    <section className="flex flex-col lg:flex-row justify-between items-center gap-8 md:gap-10 lg:gap-16 section-padding py-10 sm:py-14 md:py-20 lg:py-28 w-full">
      <div className="flex w-full min-w-0 flex-1 flex-col gap-5 md:gap-7">
        <div className="flex">
          <span className="px-4 py-2 rounded-full bg-[var(--bg-surface)] font-mono text-xs md:text-sm font-medium text-[var(--accent-cyan)]">
            {t("hero.badge")}
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] tracking-[-0.01em]">
          {t("hero.name")}
        </h1>
        <p className="min-h-[5.25rem] max-w-2xl text-base leading-[1.75] text-[var(--text-secondary)] sm:min-h-0 sm:text-lg md:text-xl lg:text-2xl">
          {t("hero.description1")}
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          {t("hero.description2")}
        </p>
        <p className="min-h-[7rem] max-w-2xl text-sm leading-[1.75] text-[var(--text-tertiary)] sm:min-h-0 sm:text-base md:text-lg">
          {t("hero.description3")}
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          {t("hero.description4")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-2 max-w-2xl">
          <a
            href="#selected-work"
            className="flex items-center justify-center px-8 py-3.5 md:py-4 rounded-lg bg-[var(--accent-cyan)] font-mono text-sm md:text-base font-semibold text-[var(--bg-primary)] hover:opacity-90 transition-opacity text-center"
          >
            {t("hero.cta.projects")} &rarr;
          </a>
          <ResumeDownloadButton
            variant="secondary"
            className="justify-center px-8 py-3.5 md:py-4 font-mono text-sm md:text-base"
          />
        </div>
        <div
          className="grid max-w-2xl grid-cols-1 items-center gap-x-4 gap-y-3 px-1 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-2"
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
        className="relative h-40 w-40 shrink-0 cursor-pointer overflow-hidden rounded-full border-4 border-[var(--accent-cyan)]/20 bg-[var(--bg-surface)] transition-all duration-300 hover:scale-105 hover:border-[var(--accent-cyan)]/40 sm:h-52 sm:w-52 md:h-64 md:w-64 lg:h-80 lg:w-80"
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
          sizes="(min-width: 1024px) 320px, (min-width: 768px) 256px, (min-width: 640px) 208px, 160px"
        />
      </button>
    </section>
  );
}
