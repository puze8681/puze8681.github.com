"use client";

import React from "react";
import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { profile } from "@/data/profile";
import DocumentFooter from "@/components/resume/DocumentFooter";

const fontBaseUrl =
  typeof window !== "undefined"
    ? window.location.origin
    : `${process.cwd()}/public`;

Font.register({
  family: "Pretendard",
  fonts: [
    { src: `${fontBaseUrl}/fonts/Pretendard-Regular.otf`, fontWeight: 400 },
    { src: `${fontBaseUrl}/fonts/Pretendard-Bold.otf`, fontWeight: 700 },
  ],
});
Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    paddingTop: 38,
    paddingBottom: 30,
    paddingHorizontal: 42,
    fontFamily: "Pretendard",
    fontSize: 8.7,
    lineHeight: 1.55,
    color: "#334155",
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: 14,
    borderBottom: "2px solid #0F172A",
    marginBottom: 18,
  },
  name: { fontSize: 24, fontWeight: 700, color: "#0F172A", lineHeight: 1.15 },
  title: { fontSize: 10.8, color: "#0891B2", marginTop: 6, lineHeight: 1.35 },
  contact: {
    fontSize: 7.6,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 1.7,
  },
  link: { color: "#0E7490", textDecoration: "none" },
  section: { marginBottom: 12 },
  sectionTitle: {
    fontSize: 12.8,
    fontWeight: 700,
    color: "#0F172A",
    paddingBottom: 5,
    borderBottom: "1px solid #CBD5E1",
    marginBottom: 10,
  },
  summary: { fontSize: 9.4, lineHeight: 1.7, color: "#334155" },
  capabilityRow: { flexDirection: "row", gap: 8 },
  capability: {
    flex: 1,
    padding: 10,
    backgroundColor: "#F8FAFC",
    borderTop: "2px solid #0891B2",
    borderRadius: 3,
  },
  capabilityTitle: {
    fontSize: 9.2,
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 4,
    lineHeight: 1.35,
  },
  capabilityText: { fontSize: 7.8, color: "#475569", lineHeight: 1.55 },
  company: { marginBottom: 9 },
  companyTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 3,
  },
  companyName: { fontSize: 11.8, fontWeight: 700, color: "#0F172A" },
  companyPeriod: { fontSize: 7.8, color: "#64748B", paddingTop: 2 },
  companyRole: {
    fontSize: 8.4,
    color: "#0891B2",
    marginTop: 1,
    marginBottom: 6,
    lineHeight: 1.4,
  },
  project: { marginBottom: 6, paddingLeft: 9, borderLeft: "2px solid #CBD5E1" },
  projectTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 3,
  },
  projectName: { fontSize: 9.3, fontWeight: 700, color: "#0F172A", flex: 1 },
  projectPeriod: { fontSize: 7.2, color: "#64748B" },
  bullet: {
    fontSize: 8.05,
    color: "#475569",
    lineHeight: 1.52,
    marginBottom: 2.5,
  },
  twoCol: { flexDirection: "row", gap: 16 },
  col: { flex: 1 },
  compactItem: { marginBottom: 5 },
  compactTitle: {
    fontSize: 9.1,
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 2,
  },
  compactMeta: { fontSize: 7.4, color: "#0891B2", marginBottom: 3 },
  compactText: { fontSize: 7.9, color: "#475569", lineHeight: 1.5 },
  skillGroup: { marginBottom: 4 },
  skillTitle: {
    fontSize: 8.4,
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 2,
  },
  skillText: { fontSize: 8, color: "#475569", lineHeight: 1.55 },
  note: {
    position: "absolute",
    left: 42,
    right: 42,
    bottom: 33,
    padding: 5,
    backgroundColor: "#ECFEFF",
    borderRadius: 3,
    fontSize: 6.4,
    color: "#0E7490",
    lineHeight: 1.35,
  },
});

type Language = "ko" | "en";
type Copy = {
  summary: string;
  capabilities: Array<[string, string]>;
  sections: {
    capabilities: string;
    experience: string;
    selected: string;
    skills: string;
    education: string;
    awards: string;
  };
  companies: Array<{
    name: string;
    role: string;
    period: string;
    projects: Array<{ name: string; period: string; bullets: string[] }>;
  }>;
  selected: Array<[string, string, string]>;
  skills: Array<[string, string]>;
  education: Array<[string, string, string]>;
  awards: string[];
  metricNote: string;
};

const copy: Record<Language, Copy> = {
  ko: {
    summary:
      profile.summary.ko,
    capabilities: [
      [
        "고객 기술 도입",
        "고객 요구 파악부터 기술 연동·검증·배포까지 도입 전반을 담당하고 현장의 요구를 제품에 반영합니다.",
      ],
      [
        "모바일 앱 개발·운영",
        "Flutter로 iOS·Android 앱을 설계하고 출시합니다. CI/CD를 구축하고 운영 중 발생한 문제를 개선합니다.",
      ],
      [
        "제품 첫 출시와 확장",
        "첫 버전을 출시하고 첫 고객사 도입 이후에도 제품을 여러 고객 환경으로 확장한 경험이 있습니다.",
      ],
    ],
    sections: {
      capabilities: "핵심 역량",
      experience: "경력",
      selected: "외부 프로젝트",
      skills: "핵심 기술",
      education: "학력 및 수료",
      awards: "대표 수상",
    },
    companies: [
      {
        name: "Pinta AI",
        role: "Forward Deployed Engineer (AI Security)",
        period: "2026.10.12 - 현재",
        projects: [
          {
            name: "고객 기술 도입 및 운영 개선",
            period: "",
            bullets: [
              "고객 PoC용 Python SDK에 실행 기록·민감정보 마스킹·정책 기반 차단을 구현하고 Pinta 운영 환경에 배포",
              "사업협력 오피스아워에서 만난 금융사에 협력제안서·기술 소개서를 전달하고, COMEUP에서 만난 5개 기업에 데모·담당팀 연결 등 후속 제안",
              "제조업 고객 현장 요구를 바탕으로 4주 PoC를 제안하고, CRM 개편 과정에서 영업 기회 10건을 신규 등록",
            ],
          },
        ],
      },
      {
        name: "하이퍼노바",
        role: "Product Engineer · 헤이링(Heyring) AI",
        period: "2026.07 - 2026.09",
        projects: [
          {
            name: "AI 언어 학습 모바일 제품",
            period: "2026.07 - 2026.09",
            bullets: [
              "모바일 CI/CD를 도입하고 빌드 시간을 21분대에서 6분대로 약 70% 단축",
              "일본어 학습과 단어·표현을 드래그해 저장하고 복습하는 기능 출시",
              "예약 통화 처리 병목을 분석하고 스케줄러·디스패처·큐·통화 실행 워커로 책임을 분리한 개선 구조 설계",
            ],
          },
        ],
      },
      {
        name: "화이트블록",
        role: "Developer · Flutter·결제·키오스크·현장 시스템",
        period: "2021.12 - 2026.02",
        projects: [
          {
            name: "잇츠미·잇츠밀",
            period: "2021.12 - 2026.02",
            bullets: [
              "합류 후 2개월 만에 잇츠미 출시. 한국외국어대학교가 첫 고객사로 서비스 도입",
              "외부 POS·키오스크 연동을 검토한 뒤 잇츠밀을 자체 개발해 주문·결제와 매장 운영을 연결",
              "퇴사 시점에 두 제품은 13개 대학에 도입. 외부 투자 없이 흑자 전환한 시점까지 핵심 제품 개발·운영을 담당",
            ],
          },
          {
            name: "베리어프리 키오스크",
            period: "2024.10 - 2025.08",
            bullets: [
              "초도 미팅부터 접근성 요구사항 구현, 시험 대응과 검증서 발급까지 전 과정 리드",
              "시험평가기관 적합 판정 및 NIA 검증시험 통과",
            ],
          },
        ],
      },
      {
        name: "로플랫",
        role: "Software Engineer",
        period: "2021.02 - 2021.12",
        projects: [
          {
            name: "캐시플레이스·SDK 샘플",
            period: "2021.02 - 2021.12",
            bullets: [
              "Android 앱과 Flask 서버 운영, 지도·쿠폰·이벤트 기능 개발",
              "고객사 SDK 도입을 위한 React Native 샘플 앱 개발",
            ],
          },
        ],
      },
      {
        name: "주식회사옷깃",
        role: "Android Developer",
        period: "2019.12 - 2020.08",
        projects: [
          {
            name: "OKIT",
            period: "2019.12 - 2020.08",
            bullets: [
              "Kotlin 기반 라이프로깅 앱 전체를 Android 개발자 1인으로 설계·구현",
            ],
          },
        ],
      },
      {
        name: "에브리웨어",
        role: "Android Developer",
        period: "2019.08 - 2019.10",
        projects: [
          {
            name: "EVERYWEAR",
            period: "2019.08 - 2019.10",
            bullets: [
              "딥러닝 기반 가상 피팅 앱을 Android 개발자 1인으로 설계·구현",
            ],
          },
        ],
      },
    ],
    selected: [
      [
        "댓츠원 면접 AI",
        "2026.10 - 현재",
        "생활기록부 기반 면접 연습 서비스를 개발·운영합니다. 화면을 새로 불러와도 답변을 보존하고, 결과 저장에 실패했을 때 복구할 수 있도록 개선했습니다.",
      ],
      [
        "한국외대 AI 학사 챗봇",
        "2026.08 - 현재 · 2026.09 PoC",
        "학칙을 검색해 답변에 근거 조항을 표시합니다. 2026년 9월 공개 2주 차 기준 일일 활성 사용자 약 80명, 하루 질문 약 300건을 기록했습니다.",
      ],
    ],
    skills: [
      ["Mobile", "Flutter · Dart · Kotlin · Java · Swift · React Native"],
      ["Web", "React · Next.js · TypeScript · Tailwind CSS"],
      [
        "Backend",
        "Spring Boot · FastAPI · Python · Node.js · Firebase · PostgreSQL",
      ],
      [
        "AI Security & Automation",
        "Agent Runtime · MCP · LLM · RAG · Playwright",
      ],
      [
        "Infrastructure & CI/CD",
        "GCP · Docker · GitHub Actions · Fastlane · Queue-based Architecture",
      ],
    ],
    education: [
      ["한국외국어대학교", "컴퓨터공학부 · 재학 중", "2020.03 - 현재"],
      [
        "소프트웨어 마에스트로 9기",
        "과학기술정보통신부 주관",
        "2018.06 - 2018.12",
      ],
    ],
    awards: [
      "SK Smarteen App Challenge 2018 · 생활 부문 우수상",
      "시선추적 모바일 앱 해커톤 · 대상",
    ],
    metricNote:
      "상세 화면과 문제 해결 과정은 포트폴리오에서, 회사별 과제·역할·성과는 성과 경력기술서에서 확인할 수 있습니다.",
  },
  en: {
    summary:
      profile.summary.en,
    capabilities: [
      [
        "Customer integration and deployment",
        "Define requirements, integrate and validate the product in customer environments, and bring customer feedback into product development.",
      ],
      [
        "Mobile development and operations",
        "Design and ship Flutter apps for iOS and Android, set up CI/CD, and fix issues that surface in production.",
      ],
      [
        "Product launch and growth",
        "Ship the first release, support the first customer, and adapt the product to work across more customer environments.",
      ],
    ],
    sections: {
      capabilities: "Core Capabilities",
      experience: "Experience",
      selected: "Client Projects",
      skills: "Core Technologies",
      education: "Education & Training",
      awards: "Selected Awards",
    },
    companies: [
      {
        name: "Pinta AI",
        role: "Forward Deployed Engineer (AI Security)",
        period: "2026.10.12 - Present",
        projects: [
          {
            name: "Customer Integration and Operations",
            period: "",
            bullets: [
              "Built and deployed a Python SDK to Pinta production for a customer PoC, with agent logging, data masking, and policy-based tool blocking",
              "Sent a proposal and technical brief to a financial firm after office hours and tailored follow-up proposals to five companies met at COMEUP",
              "Proposed a four-week PoC after a manufacturing-site visit and logged ten new sales opportunities while redesigning the CRM",
            ],
          },
        ],
      },
      {
        name: "Hypernova",
        role: "Product Engineer · Heyring AI",
        period: "2026.07 - 2026.09",
        projects: [
          {
            name: "AI language-learning mobile product",
            period: "2026.07 - 2026.09",
            bullets: [
              "Introduced mobile CI/CD and cut build time by roughly 70%, from about 21 to about 6 minutes",
              "Shipped Japanese learning and let users drag to save words and expressions for review",
              "Designed a scheduled-call architecture separating scheduler, dispatcher, queue, and call-execution workers",
            ],
          },
        ],
      },
      {
        name: "Whiteblock",
        role: "Developer · Flutter, payments, kiosks, field systems",
        period: "2021.12 - 2026.02",
        projects: [
          {
            name: "ItsMe and ItsMeal",
            period: "2021.12 - 2026.02",
            bullets: [
              "Launched ItsMe within two months of joining. Hankuk University of Foreign Studies became the first customer",
              "Evaluated external POS and kiosk systems, then built ItsMeal in-house to connect ordering, payments, and store operations",
              "The two products reached 13 universities by my departure. Owned core development and operations through the company’s transition to profitability without outside investment",
            ],
          },
          {
            name: "Barrier-free kiosk",
            period: "2024.10 - 2025.08",
            bullets: [
              "Led requirements, implementation, test response, and certification end to end",
              "Passed the testing-agency evaluation and NIA verification",
            ],
          },
        ],
      },
      {
        name: "Loplat",
        role: "Software Engineer",
        period: "2021.02 - 2021.12",
        projects: [
          {
            name: "CashPlace and SDK sample",
            period: "2021.02 - 2021.12",
            bullets: [
              "Operated the Android app and Flask server; delivered maps, coupons, and events",
              "Built a React Native sample app for client SDK adoption",
            ],
          },
        ],
      },
      {
        name: "Otgit",
        role: "Android Developer",
        period: "2019.12 - 2020.08",
        projects: [
          {
            name: "OKIT",
            period: "2019.12 - 2020.08",
            bullets: [
              "Designed and built the complete Kotlin life-logging app as the sole Android developer",
            ],
          },
        ],
      },
      {
        name: "Everywear",
        role: "Android Developer",
        period: "2019.08 - 2019.10",
        projects: [
          {
            name: "EVERYWEAR",
            period: "2019.08 - 2019.10",
            bullets: [
              "Designed and built the deep-learning virtual-fitting app as the sole Android developer",
            ],
          },
        ],
      },
    ],
    selected: [
      [
        "That'sOne AI Interview Practice",
        "2026.10 - Present",
        "Build and operate a web app for admissions interview practice based on school records. Added draft recovery after refresh and result recovery after failed saves.",
      ],
      [
        "HUFS AI Academic Chatbot",
        "2026.08 - Present · PoC since 2026.09",
        "Built a chatbot that retrieves and cites academic regulations. It reached about 80 daily active users and 300 questions per day in week two after its September 2026 launch.",
      ],
    ],
    skills: [
      ["Mobile", "Flutter · Dart · Kotlin · Java · Swift · React Native"],
      ["Web", "React · Next.js · TypeScript · Tailwind CSS"],
      [
        "Backend",
        "Spring Boot · FastAPI · Python · Node.js · Firebase · PostgreSQL",
      ],
      [
        "AI Security & Automation",
        "Agent Runtime · MCP · LLM · RAG · Playwright",
      ],
      [
        "Infrastructure & CI/CD",
        "GCP · Docker · GitHub Actions · Fastlane · Queue-based Architecture",
      ],
    ],
    education: [
      [
        "Hankuk University of Foreign Studies",
        "Division of Computer Engineering · Enrolled",
        "2020.03 - Present",
      ],
      [
        "Software Maestro, 9th Cohort",
        "Ministry of Science and ICT",
        "2018.06 - 2018.12",
      ],
    ],
    awards: [
      "SK Smarteen App Challenge 2018 · Excellence Award",
      "Eye-tracking Mobile App Hackathon · Grand Prize",
    ],
    metricNote:
      "See the portfolio for visual case studies and the impact career profile for detailed company-level challenges, roles, and outcomes.",
  },
};

function Header({ language }: { language: Language }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.name}>{profile.name[language]}</Text>
        <Text style={styles.title}>{profile.title[language]}</Text>
      </View>
      <View>
        <Text style={styles.contact}>
          {profile.email} · {profile.phone}
        </Text>
        <Link
          style={[styles.contact, styles.link]}
          src={profile.portfolio ?? ""}
        >
          puze8681.github.io
        </Link>
        <Link style={[styles.contact, styles.link]} src={profile.github}>
          github.com/puze8681
        </Link>
        <Link
          style={[styles.contact, styles.link]}
          src={profile.linkedin ?? ""}
        >
          linkedin.com/in/puze8681
        </Link>
      </View>
    </View>
  );
}

function Footer({ language }: { language: Language }) {
  return (
    <DocumentFooter language={language} label="Forward Deployed Engineer" />
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

export default function ResumeDocument({ language }: { language: Language }) {
  const t = copy[language];
  return (
    <Document
      title={`${profile.name[language]} - Resume`}
      author={profile.name[language]}
    >
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <Section title={language === "ko" ? "소개" : "Profile"}>
          <Text style={styles.summary}>{t.summary}</Text>
        </Section>
        <Section title={t.sections.capabilities}>
          <View style={styles.capabilityRow}>
            {t.capabilities.map(([title, text]) => (
              <View key={title} style={styles.capability} wrap={false}>
                <Text style={styles.capabilityTitle}>{title}</Text>
                <Text style={styles.capabilityText}>{text}</Text>
              </View>
            ))}
          </View>
        </Section>
        <Section title={t.sections.experience}>
          {t.companies.slice(0, 3).map((company) => (
            <View key={company.name} style={styles.company} wrap={false}>
              <View style={styles.companyTop}>
                <Text style={styles.companyName}>{company.name}</Text>
                <Text style={styles.companyPeriod}>{company.period}</Text>
              </View>
              <Text style={styles.companyRole}>{company.role}</Text>
              {company.projects.map((project) => (
                <View key={project.name} style={styles.project}>
                  <View style={styles.projectTop}>
                    <Text style={styles.projectName}>{project.name}</Text>
                    {project.period && (
                      <Text style={styles.projectPeriod}>{project.period}</Text>
                    )}
                  </View>
                  {project.bullets.map((bullet) => (
                    <Text key={bullet} style={styles.bullet}>
                      • {bullet}
                    </Text>
                  ))}
                </View>
              ))}
            </View>
          ))}
        </Section>
        <Footer language={language} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <Section title={language === "ko" ? "이전 경력" : "Earlier Experience"}>
          {t.companies.slice(3).map((company) => (
            <View key={company.name} style={styles.companyTop} wrap={false}>
              <View>
                <Text style={styles.compactTitle}>{company.name}</Text>
                <Text style={styles.companyRole}>{company.role}</Text>
                {company.name === (language === "ko" ? "로플랫" : "Loplat") && (
                  <Text style={styles.compactText}>
                    {language === "ko"
                      ? "Android 앱과 Flask 서버를 운영하고, React Native SDK 샘플을 개발했습니다."
                      : "Maintained an Android app and Flask backend and built a React Native SDK sample."}
                  </Text>
                )}
              </View>
              <Text style={styles.companyPeriod}>{company.period}</Text>
            </View>
          ))}
        </Section>
        <Section title={t.sections.selected}>
          <View style={styles.twoCol}>
            {[
              t.selected.filter((_, index) => index % 2 === 0),
              t.selected.filter((_, index) => index % 2 === 1),
            ].map((items, index) => (
              <View key={index} style={styles.col}>
                {items.map(([title, period, text]) => (
                  <View key={title} style={styles.compactItem} wrap={false}>
                    <Text style={styles.compactTitle}>{title}</Text>
                    <Text style={styles.compactMeta}>{period}</Text>
                    <Text style={styles.compactText}>{text}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </Section>
        <View style={styles.twoCol}>
          <View style={styles.col}>
            <Section title={t.sections.skills}>
              {t.skills.map(([title, value]) => (
                <View key={title} style={styles.skillGroup} wrap={false}>
                  <Text style={styles.skillTitle}>{title}</Text>
                  <Text style={styles.skillText}>{value}</Text>
                </View>
              ))}
            </Section>
          </View>
          <View style={styles.col}>
            <Section title={t.sections.education}>
              {t.education.map(([title, detail, period]) => (
                <View key={title} style={styles.compactItem} wrap={false}>
                  <Text style={styles.compactTitle}>{title}</Text>
                  <Text style={styles.compactText}>{detail}</Text>
                  <Text style={styles.compactMeta}>{period}</Text>
                </View>
              ))}
            </Section>
            <Section title={t.sections.awards}>
              {t.awards.map((award) => (
                <Text key={award} style={styles.bullet}>
                  • {award}
                </Text>
              ))}
            </Section>
          </View>
        </View>
        <Text style={styles.note}>{t.metricNote}</Text>
        <Footer language={language} />
      </Page>
    </Document>
  );
}
