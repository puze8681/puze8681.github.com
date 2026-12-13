"use client";

import React from "react";
import {
  Document,
  Font,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { profile } from "@/data/profile";
import DocumentFooter from "@/components/resume/DocumentFooter";

const isBrowser = typeof window !== "undefined";
const assetBase = isBrowser
  ? window.location.origin
  : `${process.cwd()}/public`;
Font.register({
  family: "Pretendard",
  fonts: [
    { src: `${assetBase}/fonts/Pretendard-Regular.otf`, fontWeight: 400 },
    { src: `${assetBase}/fonts/Pretendard-Bold.otf`, fontWeight: 700 },
  ],
});
Font.registerHyphenationCallback((word) => [word]);

const image = (path: string) =>
  isBrowser
    ? `${assetBase}/images-pdf/${encodeURI(path)}`
    : `${assetBase}/images-pdf/${path}`;

const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 38,
    paddingHorizontal: 42,
    fontFamily: "Pretendard",
    fontSize: 8.9,
    lineHeight: 1.6,
    color: "#334155",
    backgroundColor: "#FFFFFF",
  },
  cover: {
    padding: 54,
    fontFamily: "Pretendard",
    backgroundColor: "#0F172A",
    color: "#FFFFFF",
  },
  coverName: {
    fontSize: 34,
    fontWeight: 700,
    lineHeight: 1.15,
    marginBottom: 8,
  },
  coverRole: {
    fontSize: 15,
    color: "#CBD5E1",
    marginBottom: 28,
    lineHeight: 1.35,
  },
  coverStatement: {
    fontSize: 19,
    fontWeight: 700,
    lineHeight: 1.5,
    maxWidth: 390,
    marginBottom: 22,
  },
  coverSummary: {
    fontSize: 10.2,
    lineHeight: 1.78,
    color: "#CBD5E1",
    maxWidth: 390,
  },
  coverBottom: {
    position: "absolute",
    left: 54,
    right: 54,
    bottom: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingTop: 16,
    borderTop: "1px solid #334155",
  },
  coverContact: { fontSize: 8.2, color: "#94A3B8", lineHeight: 1.7 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  headerName: { fontSize: 9, fontWeight: 700, color: "#0F172A" },
  headerRole: { fontSize: 7.2, color: "#0891B2", marginTop: 2 },
  headerSection: { fontSize: 7.2, color: "#94A3B8", textAlign: "right" },
  eyebrow: {
    fontSize: 7.5,
    fontWeight: 700,
    color: "#0891B2",
    marginBottom: 7,
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
    color: "#0F172A",
    lineHeight: 1.28,
    marginBottom: 10,
  },
  intro: {
    fontSize: 9.4,
    color: "#64748B",
    lineHeight: 1.72,
    marginBottom: 18,
    maxWidth: 475,
  },
  sectionTitle: {
    fontSize: 12.5,
    fontWeight: 700,
    color: "#0F172A",
    paddingBottom: 5,
    borderBottom: "1px solid #CBD5E1",
    marginBottom: 9,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  capability: {
    width: "48.9%",
    minHeight: 80,
    padding: 11,
    backgroundColor: "#F8FAFC",
    borderTop: "2px solid #0F172A",
    borderRadius: 3,
  },
  cardTitle: {
    fontSize: 10,
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 5,
    lineHeight: 1.35,
  },
  cardText: { fontSize: 8.05, color: "#475569", lineHeight: 1.62 },
  workCard: {
    width: "32.1%",
    minHeight: 116,
    padding: 11,
    backgroundColor: "#F1F5F9",
    borderRadius: 4,
  },
  workMeta: { fontSize: 7.1, color: "#64748B", marginBottom: 5 },
  resultRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  resultCard: {
    flex: 1,
    padding: 11,
    backgroundColor: "#ECFEFF",
    borderTop: "3px solid #0891B2",
    borderRadius: 3,
  },
  resultValue: {
    fontSize: 15,
    fontWeight: 700,
    color: "#0E7490",
    lineHeight: 1.2,
  },
  resultLabel: {
    fontSize: 7.4,
    color: "#475569",
    marginTop: 4,
    lineHeight: 1.4,
  },
  caseGrid: { flexDirection: "row", gap: 14 },
  caseCol: { flex: 1 },
  label: {
    fontSize: 7.4,
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 5,
    lineHeight: 1.35,
  },
  body: { fontSize: 8.2, color: "#475569", lineHeight: 1.65 },
  bullet: {
    fontSize: 8.05,
    color: "#475569",
    lineHeight: 1.6,
    marginBottom: 3.2,
  },
  quote: {
    marginTop: 12,
    padding: 11,
    backgroundColor: "#F8FAFC",
    borderLeft: "3px solid #0891B2",
    fontSize: 8.4,
    color: "#334155",
    lineHeight: 1.66,
  },
  flow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 9 },
  flowBox: {
    flex: 1,
    minHeight: 47,
    padding: 8,
    backgroundColor: "#F1F5F9",
    borderRadius: 3,
    justifyContent: "center",
  },
  flowTitle: {
    fontSize: 7.6,
    fontWeight: 700,
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 2,
  },
  flowText: {
    fontSize: 6.6,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 1.35,
  },
  arrow: { fontSize: 10, color: "#0891B2" },
  imageRow: { flexDirection: "row", gap: 8, marginTop: 13 },
  screenImage: {
    flex: 1,
    height: 190,
    objectFit: "contain",
    backgroundColor: "#F8FAFC",
    borderRadius: 4,
  },
  wideImage: {
    width: "100%",
    height: 214,
    objectFit: "contain",
    backgroundColor: "#F8FAFC",
    borderRadius: 4,
    marginTop: 13,
  },
  imageCaption: {
    fontSize: 7,
    color: "#94A3B8",
    marginTop: 6,
    textAlign: "center",
    lineHeight: 1.4,
  },
  projectCard: {
    width: "48.9%",
    padding: 12,
    backgroundColor: "#F8FAFC",
    borderTop: "2px solid #0F172A",
    borderRadius: 3,
  },
  projectMeta: { fontSize: 7.2, color: "#0891B2", marginBottom: 5 },
  projectImage: {
    width: "100%",
    height: 118,
    objectFit: "contain",
    backgroundColor: "#FFFFFF",
    borderRadius: 3,
    marginBottom: 8,
  },
  tags: { fontSize: 7, color: "#64748B", marginTop: 7, lineHeight: 1.5 },
  link: { color: "#0E7490", textDecoration: "none" },
});

type Language = "ko" | "en";

const ko = {
  statement: "모바일 앱을 개발하고\n고객 도입과 운영까지 맡습니다.",
  summary:
    profile.summary.ko,
  capabilities: [
    [
      "고객 기술 도입",
      "고객 요구 파악부터 기술 연동·검증·배포까지 도입 전반을 담당하고 현장에서 발견한 요구를 제품에 반영합니다.",
    ],
    [
      "모바일 앱 개발·운영",
      "Flutter iOS·Android 앱의 구조, 기능, 배포와 운영 품질을 제품 단위로 책임집니다.",
    ],
    [
      "0→1 제품화와 확장",
      "고객과 제품이 없는 단계에서 첫 버전을 만들고 실제 도입과 장기 운영까지 이어갑니다.",
    ],
    [
      "웹·백엔드·현장 시스템 연동",
      "웹·백엔드·인프라에 AI 기능과 결제·키오스크·프린터 등 현장 시스템을 연동합니다.",
    ],
  ],
  selected: [
    ["잇츠미·잇츠밀", "화이트블록", "첫 출시에서 13개 대학 도입까지"],
    ["헤이링 AI", "하이퍼노바", "빌드 21분대에서 6분대로 단축, 일본어 학습 출시"],
    ["댓츠원 면접 AI", "외부 프로젝트", "학생용 면접 서비스 개발·운영, 답변 보존과 결과 복구 개선"],
  ],
};

const en = {
  statement:
    "I build mobile products and support\ncustomer rollout and ongoing operations.",
  summary:
    profile.summary.en,
  capabilities: [
    [
      "Lead technical adoption",
      "Own requirements, integration, validation and deployment across the adoption process, and feed customer needs back into the product.",
    ],
    [
      "Own the mobile product",
      "Own Flutter iOS and Android architecture, features, delivery, and operational quality as one product.",
    ],
    [
      "Build zero-to-one and scale",
      "Create the first usable version before customers exist and carry it into adoption and long-term operations.",
    ],
    [
      "Web, backend, and hardware integration",
      "Integrate web and backend services with AI features, payment systems, kiosks, and printers.",
    ],
  ],
  selected: [
    ["ItsMe and ItsMeal", "Whiteblock", "From first launch to adoption across 13 universities"],
    ["Heyring AI", "Hypernova", "Cut build time from about 21 to 6 minutes and shipped Japanese learning"],
    ["That'sOne AI Interview Practice", "Client project", "Built and operated the interview app and improved draft and result recovery"],
  ],
};

function Header({
  section,
  language,
}: {
  section: string;
  language: Language;
}) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.headerName}>{profile.name[language]}</Text>
        <Text style={styles.headerRole}>{profile.title[language]}</Text>
      </View>
      <Text style={styles.headerSection}>{section}</Text>
    </View>
  );
}
function Footer({ language }: { language: Language }) {
  return (
    <DocumentFooter language={language} label={language === "ko" ? "포트폴리오" : "Portfolio"} />
  );
}
function Heading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.intro}>{intro}</Text>
    </>
  );
}
function Results({ items }: { items: string[][] }) {
  return (
    <View style={styles.resultRow}>
      {items.map(([value, label]) => (
        <View key={label} style={styles.resultCard}>
          <Text style={styles.resultValue}>{value}</Text>
          <Text style={styles.resultLabel}>{label}</Text>
        </View>
      ))}
    </View>
  );
}
function ProjectCard({
  title,
  meta,
  description,
  tags,
  src,
}: {
  title: string;
  meta: string;
  description: string;
  tags: string;
  src?: string;
}) {
  return (
    <View style={styles.projectCard} wrap={false}>
      {src ? <Image style={styles.projectImage} src={image(src)} /> : null}
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.projectMeta}>{meta}</Text>
      <Text style={styles.cardText}>{description}</Text>
      <Text style={styles.tags}>{tags}</Text>
    </View>
  );
}

export default function PortfolioDocument({
  language,
}: {
  language: Language;
}) {
  const isKo = language === "ko";
  const t = isKo ? ko : en;
  return (
    <Document
      title={`${profile.name[language]} - Portfolio`}
      author={profile.name[language]}
    >
      <Page size="A4" style={styles.cover}>
        <Text style={styles.coverName}>{profile.name[language]}</Text>
        <Text style={styles.coverRole}>
          Forward Deployed Engineer · Product Engineer
        </Text>
        <Text style={styles.coverStatement}>{t.statement}</Text>
        <Text style={styles.coverSummary}>{t.summary}</Text>
        <View style={styles.coverBottom}>
          <View>
            <Link style={styles.coverContact} src={`mailto:${profile.email}`}>{profile.email}</Link>
            <Link style={styles.coverContact} src={`tel:${profile.phone}`}>{profile.phone}</Link>
          </View>
          <View>
            <Link style={[styles.coverContact, { textAlign: "right" }]} src={profile.portfolio ?? ""}>
              puze8681.github.io
            </Link>
            <Link style={[styles.coverContact, { textAlign: "right" }]} src={profile.github}>
              github.com/puze8681
            </Link>
            <Link style={[styles.coverContact, { textAlign: "right" }]} src={profile.linkedin ?? ""}>
              linkedin.com/in/puze8681
            </Link>
          </View>
        </View>
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={isKo ? "소개 · 핵심 역량" : "PROFILE · CAPABILITIES"}
          language={language}
        />
        <Heading
          eyebrow="01 · PROFILE"
          title={
            isKo
              ? "모바일을 중심으로 제품 전반을 책임집니다"
              : "Owning the Whole Product from a Mobile Core"
          }
          intro={t.summary}
        />
        <View style={styles.grid}>
          {t.capabilities.map(([title, text]) => (
            <View key={title} style={styles.capability} wrap={false}>
              <Text style={styles.cardTitle}>{title}</Text>
              <Text style={styles.cardText}>{text}</Text>
            </View>
          ))}
        </View>
        <Text style={[styles.sectionTitle, { marginTop: 18 }]}>
          {isKo ? "대표 프로젝트" : "Selected Projects"}
        </Text>
        <View style={styles.grid}>
          {t.selected.map(([title, meta, text]) => (
            <View key={title} style={styles.workCard} wrap={false}>
              <Text style={styles.cardTitle}>{title}</Text>
              <Text style={styles.workMeta}>{meta}</Text>
              <Text style={styles.cardText}>{text}</Text>
            </View>
          ))}
        </View>
        <Footer language={language} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={
            isKo
              ? "대표 작업 · 잇츠미·잇츠밀"
              : "SELECTED WORK · ITSME & ITSMEAL"
          }
          language={language}
        />
        <Heading
          eyebrow="ZERO TO ONE · SCALE · OPERATIONS"
          title={
            isKo
              ? "잇츠미·잇츠밀의 출시와 대학 도입"
              : "Launching and Scaling ItsMe and ItsMeal"
          }
          intro={
            isKo
              ? "고객사와 매출, 운영 중인 서비스가 없던 시기에 합류해 잇츠미를 출시하고 잇츠밀을 자체 개발했습니다. 퇴사 시점에 두 제품은 13개 대학에 도입됐고, 외부 투자 없이 흑자 전환한 시점까지 핵심 제품의 개발과 운영을 맡았습니다."
              : "I joined before Whiteblock had a live service, customers, or revenue. I launched ItsMe and built ItsMeal in-house. The two products reached 13 universities by my departure. I managed core development and operations through the company’s transition to profitability without outside investment."
          }
        />
        <Results
          items={
            isKo
              ? [
                  ["2개월", "잇츠미 첫 버전 출시"],
                  ["13개", "도입 대학 · 2026.02"],
                  ["사업 흑자 전환", "전환 시점까지 제품 개발·운영"],
                ]
              : [
                  ["2 months", "ItsMe first launch"],
                  ["13", "Universities · Feb 2026"],
                  ["Profitability", "Product development and operations"],
                ]
          }
        />
        <View style={styles.caseGrid}>
          <View style={styles.caseCol}>
            <Text style={styles.label}>{isKo ? "잇츠미" : "ItsMe"}</Text>
            <Text style={styles.body}>
              {isKo
                ? "입사 후 2개월 만에 Flutter 앱을 출시했고, 한국외국어대학교가 첫 고객사가 됐습니다. 이후 대학별 요구를 공통 기능에 반영하며 제품을 운영했습니다."
                : "I launched the Flutter app within two months. Hankuk University of Foreign Studies became the first customer. I adapted shared features to meet the needs of more universities as the service grew."}
            </Text>
          </View>
          <View style={styles.caseCol}>
            <Text style={styles.label}>{isKo ? "잇츠밀" : "ItsMeal"}</Text>
            <Text style={styles.body}>
              {isKo
                ? "외부 POS·키오스크 연동보다 직접 만드는 편이 낫다고 판단해, 예정에 없던 POS·키오스크·KDS·매장 운영 제품을 0→1로 설계하고 개발했습니다."
                : "Concluded that an in-house system was better than external POS/kiosk integration and designed the unplanned POS, kiosk, KDS, and store-operations product from zero."}
            </Text>
          </View>
        </View>
        <View style={styles.imageRow}>
          <Image style={styles.screenImage} src={image("itsme/itsme1.png")} />
          <Image style={styles.screenImage} src={image("itsmeal/kiosk1.png")} />
          <Image style={styles.screenImage} src={image("itsmeal/pos1.png")} />
        </View>
        <Text style={styles.imageCaption}>
          {isKo
            ? "잇츠미 모바일 · 잇츠밀 키오스크 · 잇츠밀 POS"
            : "ItsMe mobile · ItsMeal kiosk · ItsMeal POS"}
        </Text>
        <Footer language={language} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={
            isKo
              ? "대표 작업 · 잇츠미·잇츠밀 계속"
              : "SELECTED WORK · ITSME & ITSMEAL CONTINUED"
          }
          language={language}
        />
        <Heading
          eyebrow="FIELD SYSTEMS · ACCESSIBILITY"
          title={
            isKo
              ? "잇츠밀의 매장 운영과 키오스크 접근성"
              : "ItsMeal Store Operations and Kiosk Accessibility"
          }
          intro={
            isKo
              ? "결제·주문·주방·호출·매출을 키오스크와 매장 장비에 연결했습니다. 접근성 기능을 구현하고 시험평가에 대응했습니다."
              : "Connected payments, catalog, orders, kitchen display, pagers, sales, kiosks, and external hardware into one field-operations flow."
          }
        />
        <Results
          items={
            isKo
              ? [
                  ["100곳 이상", "도입 매장 · 2025년 여름"],
                  ["300대 이상", "설치 기기 · 2025년 여름"],
                  ["NIA", "베리어프리 검증 통과"],
                ]
              : [
                  ["100+", "Stores · Summer 2025"],
                  ["300+", "Installed devices · Summer 2025"],
                  ["NIA", "Accessibility verified"],
                ]
          }
        />
        <View style={styles.caseGrid}>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "하드웨어와 결제" : "Hardware and Payments"}
            </Text>
            {(isKo
              ? [
                  "ANDNVCAT 및 WVCAT 계열 결제",
                  "USB·LAN·Bluetooth 프린터",
                  "NFC·바코드 스캐너·FaceSign",
                ]
              : [
                  "ANDNVCAT and WVCAT-family payments",
                  "USB, LAN, and Bluetooth printers",
                  "NFC, barcode scanners, and FaceSign",
                ]
            ).map((x) => (
              <Text key={x} style={styles.bullet}>
                • {x}
              </Text>
            ))}
          </View>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "베리어프리 키오스크" : "Barrier-free Kiosk"}
            </Text>
            {(isKo
              ? [
                  "TTS·포커스·단계별 음성 안내",
                  "고대비·확대·낮은 자세 모드",
                  "시험평가기관 대응과 검증서 발급",
                ]
              : [
                  "TTS, focus, and step guidance",
                  "High contrast, zoom, and low-position mode",
                  "Testing response and certification",
                ]
            ).map((x) => (
              <Text key={x} style={styles.bullet}>
                • {x}
              </Text>
            ))}
          </View>
        </View>
        <View style={styles.imageRow}>
          <Image style={styles.screenImage} src={image("itsmeal/kiosk2.png")} />
          <Image style={styles.screenImage} src={image("itsmeal/kiosk3.png")} />
          <Image style={styles.screenImage} src={image("itsmeal/kiosk4.png")} />
        </View>
        <Text style={styles.quote}>
          {isKo
            ? "실제 도입 규모와 현장 운영, 접근성 검증, 사업 성장이 이 프로젝트의 성과를 보여줍니다."
            : "Deployment scale, field operations, accessibility verification, and business growth demonstrate the project's impact."}
        </Text>
        <Footer language={language} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={
            isKo ? "대표 작업 · 헤이링 AI" : "SELECTED WORK · HEYRING AI"
          }
          language={language}
        />
        <Heading
          eyebrow={
            isKo
              ? "회사 프로젝트 · 2026.07 - 2026.09"
              : "COMPANY PROJECT · 2026.07 - 2026.09"
          }
          title={isKo ? "헤이링(Heyring) AI" : "Heyring AI"}
          intro={
            isKo
              ? "AI 튜터와의 예약 통화와 맞춤 피드백을 제공하는 언어 학습 제품에서 모바일 앱, 학습 기능, 배포 파이프라인과 예약 통화 처리 인프라의 개선 설계를 담당했습니다."
              : "For an AI language-learning app, I shipped Flutter learning features, improved mobile delivery, and designed a new architecture for scheduled calls."
          }
        />
        <Results
          items={
            isKo
              ? [
                  ["21분대 → 6분대", "모바일 빌드 시간 · 약 70% 단축"],
                  ["예약 통화", "처리 구조 개선 설계"],
                  ["영어 + 일본어", "지원 학습 언어"],
                ]
              : [
                  ["~21 min → ~6 min", "Mobile build time · down about 70%"],
                  ["Scheduled calls", "New architecture designed"],
                  ["English + Japanese", "Learning languages"],
                ]
          }
        />
        <View style={styles.caseGrid}>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "문제와 역할" : "Problem and Role"}
            </Text>
            <Text style={styles.body}>
              {isKo
                ? "입사 직후 긴 모바일 빌드 과정과 영어 중심 학습 경험을 개선했습니다. 예약 통화 작업은 API와 같은 EC2에서 처리되어 커넥션 한도 때문에 실행이 지연되는 문제가 있었습니다."
                : "Improved a long mobile build process and an English-only learning experience. Scheduled calls shared one EC2 instance with the API and hit connection limits."}
            </Text>
          </View>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "주요 실행" : "Key Actions"}
            </Text>
            {(isKo
              ? [
                  "모바일 CI/CD 적용과 빌드 병목 개선",
                  "일본어 학습과 단어·표현 저장·복습 기능",
                  "예약 통화 처리 책임을 단계별로 나눈 개선 구조 설계",
                ]
              : [
                  "Introduced mobile CI/CD and removed build bottlenecks",
                  "Added Japanese and save-and-review learning",
                  "Designed separate stages for scheduled-call processing",
                ]
            ).map((x) => (
              <Text key={x} style={styles.bullet}>
                • {x}
              </Text>
            ))}
          </View>
        </View>
        <Text style={styles.sectionTitle}>
          {isKo
            ? "예약 통화 처리 개선 설계"
            : "Scheduled-call Infrastructure Redesign"}
        </Text>
        <View style={styles.flow}>
          {(isKo
            ? [
                ["Scheduler", "1분 주기 대상 생성"],
                ["Dispatcher", "통화 조건 판단"],
                ["Queue", "비동기 작업 완충"],
                ["Worker", "실제 통화 실행"],
              ]
            : [
                ["Scheduler", "Create due work"],
                ["Dispatcher", "Evaluate calls"],
                ["Queue", "Buffer async work"],
                ["Worker", "Execute calls"],
              ]
          ).map(([a, b], i, arr) => (
            <React.Fragment key={a}>
              <View style={styles.flowBox}>
                <Text style={styles.flowTitle}>{a}</Text>
                <Text style={styles.flowText}>{b}</Text>
              </View>
              {i < arr.length - 1 ? <Text style={styles.arrow}>›</Text> : null}
            </React.Fragment>
          ))}
        </View>
        <Text style={styles.quote}>
          {isKo
            ? "단일 서버의 병목을 줄이고 한 단계의 장애가 다른 작업에 번지지 않도록 처리 단계를 나누고, 각 단계에 맞는 관리형 서비스를 선정했습니다."
            : "The design separates scheduled-call processing into stages and assigns a managed service to each stage to limit bottlenecks and contain failures."}
        </Text>
        <Footer language={language} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={isKo ? "대표 작업 · 댓츠원 면접 AI" : "SELECTED WORK · THAT'SONE AI INTERVIEW PRACTICE"}
          language={language}
        />
        <Heading
          eyebrow={isKo ? "2026.10 - 현재" : "2026.10 - Present"}
          title={isKo ? "댓츠원 면접 AI" : "That'sOne AI Interview Practice"}
          intro={
            isKo
              ? "학생이 학교생활기록부에 담긴 활동을 바탕으로 대학 입시 면접을 연습하는 웹 서비스를 개발하고 운영하고 있습니다."
              : "I build and operate a web app that helps students practice for university admissions interviews using activities from their school records."
          }
        />
        <View style={styles.caseGrid}>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "학생용 면접 연습" : "Interview Practice for Students"}
            </Text>
            <Text style={styles.body}>
              {isKo
                ? "생활기록부 PDF에서 활동을 찾아 맞춤 질문을 만들고, 질문의 근거가 된 문장을 표시합니다. 학생은 음성이나 텍스트로 답하고, 문항별 피드백과 PDF 리포트를 연습 이력에서 확인할 수 있습니다."
                : "The app generates questions from a student’s school record and shows the passages that informed each question. Students can answer by voice or text and revisit their feedback and PDF reports."}
            </Text>
          </View>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "배포와 운영 개선" : "Deployment and Operations"}
            </Text>
            <Text style={styles.body}>
              {isKo
                ? "Gemini와 Cloud Speech-to-Text를 연동하고 Cloud Run에 배포했습니다. 화면이 갱신되더라도 작성 중인 답변이 유지되도록 했으며, PDF 읽기 오류를 진단하고 결과 저장 실패 시 복구할 수 있도록 개선했습니다."
                : "I integrated Gemini and Cloud Speech-to-Text and deployed the app on Cloud Run. I added draft preservation across refreshes and improved diagnostics for PDF reading errors and recovery after failed result saves."}
            </Text>
          </View>
        </View>
        <Image
          style={styles.wideImage}
          src={image("thatsone/interview-report.png")}
        />
        <Text style={styles.imageCaption}>
          {isKo ? "가상 샘플로 생성한 면접 연습 리포트" : "Practice report generated from synthetic data"}
        </Text>
        <Footer language={language} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={
            isKo
              ? "추가 사례 · 한국외대 AI 챗봇"
              : "ADDITIONAL CASE · HUFS AI CHATBOT"
          }
          language={language}
        />
        <Heading
          eyebrow="AI · RAG · EDUCATION AX"
          title={isKo ? "한국외대 AI 학사 챗봇" : "HUFS AI Academic Chatbot"}
          intro={
            isKo
              ? "전자규정집과 학사 데이터를 바탕으로 질문에 답하고 근거 조항을 표시하는 챗봇입니다. 검증된 Q&A와 학칙 검색을 결합하고, 회귀 테스트로 답변 품질을 확인합니다."
              : "The chatbot answers academic questions and cites relevant regulations. It combines verified Q&A with retrieval from academic regulations and uses regression tests to check answer quality."
          }
        />
        <Results
          items={
            isKo
              ? [
                  ["약 80명", "일일 활성 사용자 · 공개 2주 차"],
                  ["약 300건", "하루 질문 수 · 공개 2주 차"],
                  ["PoC 진행 중", "2026년 9월 공개"],
                ]
              : [
                  ["About 80", "Daily active users · Week two"],
                  ["About 300", "Questions per day · Week two"],
                  ["Ongoing PoC", "Launched Sep 2026"],
                ]
          }
        />
        <View style={styles.caseGrid}>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "핵심 설계" : "Core Design"}
            </Text>
            {(isKo
              ? [
                  "검증된 Q&A와 학칙·규정 조항 검색을 활용한 답변",
                  "답변별 학칙·규정 근거 조항 인용",
                  "낮은 신뢰도 답변의 검토·승인 흐름",
                ]
              : [
                  "Verified Q&A and retrieval from academic regulations",
                  "Regulation citations attached to answers",
                  "Review and approval for low confidence",
                ]
            ).map((x) => (
              <Text key={x} style={styles.bullet}>
                • {x}
              </Text>
            ))}
          </View>
          <View style={styles.caseCol}>
            <Text style={styles.label}>
              {isKo ? "품질 운영" : "Quality Operations"}
            </Text>
            {(isKo
              ? [
                  "질의 정규화와 평가 데이터 관리",
                  "회귀 테스트 기반 품질 검증",
                  "실사용 질문을 통한 지속 개선",
                ]
              : [
                  "Query normalization and evaluation data",
                  "Regression-based quality checks",
                  "Continuous improvement from live questions",
                ]
            ).map((x) => (
              <Text key={x} style={styles.bullet}>
                • {x}
              </Text>
            ))}
          </View>
        </View>
        <Image
          style={styles.wideImage}
          src={image("hufs-chatbot/og-image.png")}
        />
        <Link
          style={[styles.body, styles.link, { marginTop: 9 }]}
          src="https://chat.hufs.ac.kr/"
        >
          https://chat.hufs.ac.kr/
        </Link>
        <Footer language={language} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={isKo ? "추가 작업 · DX/AX" : "ADDITIONAL WORK · DX/AX"}
          language={language}
        />
        <Heading
          eyebrow="ADDITIONAL WORK"
          title={
            isKo
              ? "다른 도메인의 운영 문제를 제품으로"
              : "Turning More Operational Problems into Products"
          }
          intro={
            isKo
              ? "대표 사례 외에도 교육, AI 보안기업 운영, 지역 매장 서비스에서 웹·앱·키오스크와 자동화를 연결했습니다."
              : "Beyond the selected cases, I connected web, mobile, kiosks, and automation across education, AI security operations, and local commerce."
          }
        />
        <View style={styles.grid}>
          <ProjectCard
            src="thatsone/kiosk-landing.png"
            title={isKo ? "댓츠원 DX 플랫폼" : "That'sOne DX Platform"}
            meta={isKo ? "2026.05 - 2026.10" : "2026.05 - 2026.10"}
            description={
              isKo
                ? "관리자 웹·학생용 PWA·내부 키오스크를 구축하고 실장이 진행하던 학생 상담에 AI 지원 기능을 적용했습니다."
                : "Built an admin web app, a student PWA and an internal kiosk, and added AI support for student counseling."
            }
            tags="Next.js · Spring Boot · PostgreSQL · PWA · AI"
          />
          <ProjectCard
            title={isKo ? "Pinta AI 사내 운영 자동화" : "Pinta AI Internal Automation"}
            meta={
              isKo
                ? "2026.07 - 2026.09 · 합류 전"
                : "2026.07 - 2026.09 · PRE-EMPLOYMENT"
            }
            description={
              isKo
                ? "부가세 증빙 분류·연결, 지원사업 서류·예산 검산 도구와 CRM을 초기 구축했습니다. 입사 후 CRM 개편·운영 전환으로 이어졌습니다."
                : "Built tax-evidence workflows, application-document and budget tools, and the initial CRM. Continued CRM improvements and operational migration after joining."
            }
            tags="TypeScript · Node.js · PostgreSQL · Playwright · LLM"
          />
          <ProjectCard
            src="raintown/raintown-admin1.png"
            title={isKo ? "레인타운쿠폰" : "Raintown Coupon"}
            meta={isKo ? "2025.02 - 현재" : "2025.02 - PRESENT"}
            description={
              isKo
                ? "디자인, Flutter 앱, Firebase 백엔드, React 관리자 웹, 배포와 운영을 연결해 실제 서비스를 지속 운영하고 있습니다."
                : "Operating the live product across design, Flutter, Firebase backend, React admin, delivery, and support."
            }
            tags="Flutter · Firebase · React · Next.js"
          />
        </View>
        <Footer language={language} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header
          section={
            isKo ? "추가 작업 · 현장 시스템" : "ADDITIONAL WORK · FIELD SYSTEMS"
          }
          language={language}
        />
        <Heading
          eyebrow="ADDITIONAL WORK"
          title={
            isKo
              ? "현장에서 검증한 결제·키오스크 경험"
              : "Payment and Kiosk Work Proven in the Field"
          }
          intro={
            isKo
              ? "치지직 팝업스토어에서는 얼굴인식 결제를, KLPGA 대회에서는 재고와 현장 발권을 연결했습니다."
              : "Connected face authentication to payments in a pop-up store and inventory to on-site ticketing at golf tournaments."
          }
        />
        <View style={styles.grid}>
          <ProjectCard
            src="chzzk/Slide 16_9 - 29.png"
            title={isKo ? "치지직 팝업스토어 키오스크" : "Chzzk Pop-up Kiosk"}
            meta="2024.05"
            description={
              isKo
                ? "네이버 FaceSign 얼굴인식 결제와 팝업스토어 현장 주문·결제를 연결했습니다."
                : "Connected Naver FaceSign with on-site ordering and payment."
            }
            tags="Flutter · Kiosk · FaceSign · Payments"
          />
          <ProjectCard
            src="klpga/klpga1.png"
            title={isKo ? "KLPGA 입장권 키오스크" : "KLPGA Ticket Kiosk"}
            meta="2025.04 - 2025.08"
            description={
              isKo
                ? "사전 협의된 4개 대회의 티켓 선택, 재고 연동, 결제와 발권 흐름을 개발했습니다."
                : "Built ticket selection, inventory sync, payment, and issuing for four agreed tournaments."
            }
            tags="Flutter · Kiosk · Payments · Ticketing"
          />
        </View>
        <Footer language={language} />
      </Page>
    </Document>
  );
}
