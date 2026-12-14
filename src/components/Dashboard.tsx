"use client";

import Link from "next/link";
import { ArrowUpRight, Cable, Layers3, Rocket, Wrench } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const overviewData = {
  ko: {
    title: "제품의 첫 출시부터 운영까지",
    description:
      "요구사항을 정리하고 첫 버전을 출시한 뒤, 고객이 실제로 쓰는 환경에서 제품을 개선합니다.",
    capabilities: [
      {
        icon: Rocket,
        title: "0→1 제품 구축",
        description: "요구사항을 정리하고 제품 구조를 설계해 첫 버전을 출시합니다.",
      },
      {
        icon: Layers3,
        title: "모바일 중심 제품 개발",
        description: "Flutter 앱을 중심으로 웹·백엔드·인프라까지 제품에 필요한 영역을 연결해 개발합니다.",
      },
      {
        icon: Cable,
        title: "외부 시스템·현장 장비 연동",
        description: "결제·인증 서비스와 프린터·NFC 등 현장 장비를 제품 흐름에 맞게 연동합니다.",
      },
      {
        icon: Wrench,
        title: "출시 이후 운영 개선",
        description: "빌드 시간을 줄이고, 서비스와 현장 장비에서 발생한 문제를 분석해 개선합니다.",
      },
    ],
    selectedTitle: "대표 프로젝트",
    works: [
      {
        category: "화이트블록 · 대학 생활 앱과 매장 운영 시스템",
        title: "잇츠미·잇츠밀",
        summary: "합류 후 2개월 만에 잇츠미를 출시했고, 한국외대가 첫 고객사가 됐습니다. 외부 POS·키오스크 연동을 검토한 뒤 잇츠밀을 자체 개발했습니다.",
        outcome: "첫 고객에서 13개 대학 도입까지 · 2026년 2월 기준",
        href: "/portfolio/itsme",
      },
      {
        category: "하이퍼노바 · AI 전화 언어 학습 앱",
        title: "헤이링 AI",
        summary: "일본어 학습과 표현 저장 기능을 출시하고 모바일 CI/CD를 개선했습니다. 예약 통화의 병목을 분석해 처리 구조를 설계했습니다.",
        outcome: "모바일 빌드 시간 21분대 → 6분대",
        href: "/portfolio/heyring-ai",
      },
      {
        category: "외부 프로젝트 · 생활기록부 기반 입시 면접 연습",
        title: "댓츠원 면접 AI",
        summary: "생활기록부 기반 질문, 음성·텍스트 답변, 문항별 피드백을 제공하는 학생용 서비스를 개발하고 배포했습니다.",
        outcome: "새로고침 시 작성 중인 답변 유지 · 결과 저장 실패 시 복구",
        href: "/portfolio/thats-one-interview-ai",
      },
    ],
  },
  en: {
    title: "From first launch to ongoing operations",
    description:
      "I define requirements, ship the first release, and improve the product in the environments where customers use it.",
    capabilities: [
      {
        icon: Rocket,
        title: "Zero-to-One Products",
        description: "I clarify requirements, design the product architecture, and ship the first release.",
      },
      {
        icon: Layers3,
        title: "Mobile-Led, End to End",
        description: "Starting with Flutter, I connect web, backend, and infrastructure into one coherent product.",
      },
      {
        icon: Cable,
        title: "External Systems & Hardware",
        description: "I integrate payment and authentication services, printers, and NFC devices into product workflows.",
      },
      {
        icon: Wrench,
        title: "Operational Improvement",
        description: "I shorten build times and address issues in production and on-site hardware.",
      },
    ],
    selectedTitle: "Selected Projects",
    works: [
      {
        category: "Whiteblock · Campus Life App and Store Operations",
        title: "ItsMe and ItsMeal",
        summary: "Launched ItsMe within two months of joining, with HUFS as its first customer. Built ItsMeal in-house after evaluating external POS and kiosk systems.",
        outcome: "Grew from the first customer to 13 universities by February 2026",
        href: "/portfolio/itsme",
      },
      {
        category: "Hypernova · AI Phone-Based Language Learning",
        title: "Heyring AI",
        summary: "Shipped Japanese learning and vocabulary saving, improved mobile CI/CD, and designed a new architecture for scheduled calls.",
        outcome: "Mobile build time: about 21 min → about 6 min",
        href: "/portfolio/heyring-ai",
      },
      {
        category: "Client Project · Admissions Interview Practice",
        title: "That'sOne AI Interview Practice",
        summary: "Built and deployed a web app that generates interview questions from school records and gives students feedback on spoken or written answers.",
        outcome: "Kept draft answers on refresh and recovered results after failed saves",
        href: "/portfolio/thats-one-interview-ai",
      },
    ],
  },
};

export default function Dashboard() {
  const { language } = useLanguage();
  const content = overviewData[language];

  return (
    <section className="section-padding w-full bg-[var(--bg-surface)] py-14 md:py-20">
      <div className="flex flex-col gap-12 md:gap-16">
        <div id="selected-work" className="scroll-mt-20 flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
              {content.selectedTitle}
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            {content.works.map((work) => (
              <Link
                key={work.href}
                id={work.href === "/portfolio/itsme" ? "whiteblock-products" : undefined}
                href={work.href}
                className="group flex min-h-full scroll-mt-20 flex-col gap-5 rounded-xl bg-[var(--bg-inset)] p-5 transition-colors hover:bg-[var(--bg-primary)] md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs leading-[1.5] text-[var(--text-muted)]">{work.category}</span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cyan)]" aria-hidden="true" />
                </div>
                <div className="flex flex-1 flex-col gap-3">
                  <h3 className="text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)] md:text-2xl">{work.title}</h3>
                  <p className="text-sm leading-[1.7] text-[var(--text-secondary)]">{work.summary}</p>
                </div>
                <div className="border-t border-[var(--bg-surface)] pt-4">
                  <p className="text-sm font-semibold leading-[1.6] text-[var(--text-primary)]">{work.outcome}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-[var(--accent-cyan)]">
                    {language === "ko" ? "사례 보기" : "View case study"}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div className="flex flex-col gap-4">
            <h2 className="max-w-xl text-3xl font-bold text-[var(--text-primary)] sm:text-4xl md:text-5xl">
              {content.title}
            </h2>
            <p className="max-w-xl text-base leading-[1.75] text-[var(--text-secondary)] md:text-lg">
              {content.description}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
            {content.capabilities.map((capability) => (
              <article key={capability.title} className="flex flex-col gap-3 rounded-xl bg-[var(--bg-inset)] p-5 md:p-6">
                <capability.icon className="h-5 w-5 text-[var(--accent-cyan)]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{capability.title}</h3>
                <p className="text-sm leading-[1.7] text-[var(--text-secondary)]">{capability.description}</p>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
