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
    paddingTop: 40,
    paddingBottom: 38,
    paddingHorizontal: 42,
    fontFamily: "Pretendard",
    fontSize: 8.5,
    lineHeight: 1.56,
    color: "#334155",
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: 12,
    borderBottom: "2px solid #0F172A",
    marginBottom: 18,
  },
  name: { fontSize: 21, fontWeight: 700, color: "#0F172A", lineHeight: 1.22 },
  role: { fontSize: 9.5, color: "#0891B2", marginTop: 6, lineHeight: 1.4 },
  contact: {
    fontSize: 7.4,
    color: "#64748B",
    textAlign: "right",
    lineHeight: 1.65,
  },
  link: { color: "#0E7490", textDecoration: "none" },
  eyebrow: {
    fontSize: 7.4,
    fontWeight: 700,
    color: "#0891B2",
    marginBottom: 6,
  },
  pageTitle: {
    fontSize: 19,
    fontWeight: 700,
    color: "#0F172A",
    lineHeight: 1.25,
    marginBottom: 8,
  },
  pageIntro: {
    fontSize: 9.1,
    color: "#64748B",
    lineHeight: 1.68,
    marginBottom: 16,
  },
  metricRow: { flexDirection: "row", gap: 8, marginBottom: 17 },
  metric: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 9,
    backgroundColor: "#F1F5F9",
    borderTop: "3px solid #0891B2",
    borderRadius: 4,
  },
  metricValue: {
    fontSize: 13.5,
    fontWeight: 700,
    color: "#0F172A",
    lineHeight: 1.2,
  },
  metricLabel: { fontSize: 7.1, color: "#64748B", marginTop: 3 },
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
    minHeight: 72,
    padding: 10,
    backgroundColor: "#F8FAFC",
    borderTop: "2px solid #0F172A",
    borderRadius: 3,
  },
  cardTitle: {
    fontSize: 9.8,
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 4,
    lineHeight: 1.35,
  },
  cardText: { fontSize: 7.8, color: "#475569", lineHeight: 1.58 },
  timelineItem: { flexDirection: "row", marginBottom: 7 },
  timelinePeriod: { width: 100, fontSize: 7.7, color: "#64748B" },
  timelineCompany: {
    width: 102,
    fontSize: 8.4,
    fontWeight: 700,
    color: "#0F172A",
  },
  timelineRole: { fontSize: 7.9, color: "#475569", marginBottom: 2 },
  companyHeader: {
    paddingBottom: 12,
    marginBottom: 13,
    borderBottom: "1px solid #CBD5E1",
  },
  companyTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  companyName: {
    fontSize: 19,
    fontWeight: 700,
    color: "#0F172A",
    lineHeight: 1.22,
  },
  companyPeriod: { fontSize: 7.7, color: "#64748B", paddingTop: 4 },
  companyRole: {
    fontSize: 8.8,
    color: "#0891B2",
    marginTop: 4,
    lineHeight: 1.4,
  },
  companySummary: {
    fontSize: 8.4,
    color: "#475569",
    lineHeight: 1.62,
    marginTop: 8,
  },
  project: {
    padding: 11,
    marginBottom: 10,
    backgroundColor: "#F8FAFC",
    borderLeft: "3px solid #0891B2",
    borderRadius: 4,
  },
  projectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 5,
  },
  projectTitle: {
    fontSize: 10.7,
    fontWeight: 700,
    color: "#0F172A",
    flex: 1,
    lineHeight: 1.3,
  },
  projectPeriod: { fontSize: 7.1, color: "#64748B", paddingTop: 2 },
  context: {
    fontSize: 7.8,
    color: "#475569",
    lineHeight: 1.56,
    marginBottom: 7,
  },
  columns: { flexDirection: "row", gap: 12 },
  column: { flex: 1 },
  label: {
    fontSize: 7.1,
    fontWeight: 700,
    color: "#0F172A",
    marginBottom: 3,
    lineHeight: 1.35,
  },
  body: { fontSize: 7.75, color: "#475569", lineHeight: 1.58 },
  bullet: {
    fontSize: 7.65,
    color: "#475569",
    lineHeight: 1.52,
    marginBottom: 2.5,
  },
  result: {
    marginTop: 7,
    padding: 7,
    backgroundColor: "#E6F7FB",
    borderRadius: 3,
  },
  resultText: {
    fontSize: 7.8,
    fontWeight: 700,
    color: "#0E7490",
    lineHeight: 1.52,
  },
  compact: {
    width: "48.9%",
    padding: 10,
    backgroundColor: "#F8FAFC",
    borderTop: "2px solid #0F172A",
    borderRadius: 3,
  },
  compactMeta: { fontSize: 7.2, color: "#0891B2", marginBottom: 5 },
  compactText: {
    fontSize: 7.65,
    color: "#475569",
    lineHeight: 1.55,
    marginBottom: 5,
  },
});

type Language = "ko" | "en";
type Case = {
  title: string;
  period: string;
  context: string;
  role: string;
  actions: string[];
  result: string;
};
type Company = {
  name: string;
  period: string;
  role: string;
  summary: string;
  cases: Case[];
};

const content = {
  ko: {
    title: "성과 기반 경력기술서",
    intro:
      profile.summary.ko,
    metrics: [
      ["7년", "제품 개발 경력"],
      ["FDE", "현재 역할"],
      ["Mobile·Web", "Backend까지 연결"],
      ["AI Security", "Agent·MCP Runtime"],
    ],
    capabilities: [
      [
        "고객 기술 도입",
        "고객 요구 파악부터 기술 연동·검증·배포까지 도입 전반을 담당하고 현장의 요구를 제품에 반영합니다.",
      ],
      [
        "모바일 제품 오너십",
        "Flutter iOS·Android 앱의 구조, 기능, 배포와 운영 품질을 제품 단위로 책임집니다.",
      ],
      [
        "0→1 제품화와 확장",
        "불명확한 요구사항을 제품으로 정의하고 첫 출시, 고객 도입과 장기 운영까지 이어갑니다.",
      ],
      [
        "제품 경계를 넘는 실행",
        "웹·백엔드·인프라·AI와 현장 장비를 문제 해결에 필요한 범위까지 연결합니다.",
      ],
    ],
    labels: {
      context: "배경과 과제",
      role: "책임 범위",
      actions: "주요 실행",
      result: "성과 및 현재 상태",
      career: "회사별 경력",
    },
    companies: [
      {
        name: "Pinta AI",
        period: "2026.10.12 - 현재",
        role: "Forward Deployed Engineer (AI Security)",
        summary:
          "고객사의 기술 도입 전반을 담당합니다. 기업 미팅에서 적용 범위와 검증 항목을 구체화해 PoC와 협력을 제안했습니다. 고객 PoC용 Python SDK를 개발하고 Pinta 운영 환경에 배포했습니다.",
        cases: [
          {
            title: "Python AgentRunner SDK 개발과 운영 배포",
            period: "2026.10.12 - 현재",
            context:
              "고객의 Python AgentRunner 환경에서 실행을 기록하고, Pinta 정책으로 도구 실행을 제어할 SDK 연동이 필요했습니다.",
            role: "고객 샘플 실행 환경과 SDK 개발, 백엔드·운영 콘솔 연동, 배포 검증과 고객 설치 안내를 담당했습니다.",
            actions: [
              "모델·도구 호출 기록, 마스킹, 실행 전 정책 판정·차단 구현",
              "일반 응답·스트리밍과 탐지·차단 결과 표시 검증",
              "고객 제보 기반 합성 입력 6건을 SDK 3개 버전에서 비교하고 개선판 병합",
            ],
            result: "11월 17~18일 Pinta 운영 환경 반영 확인. 콘솔 3개 화면 연동, 고객에게 SDK 전달, 개선판 설치 후 테스트 92건 통과",
          },
          {
            title: "기업 접점 발굴과 PoC·협력 제안",
            period: "2026.10.12 - 현재",
            context:
              "기업과의 첫 미팅에서 보안 요구를 파악하고, 고객 실무팀이 제품 적용 범위를 검토할 수 있는 자료를 마련해야 했습니다.",
            role: "사업협력 프로그램 지원부터 기업 조사, 미팅과 후속 제안을 맡았습니다. 확인한 요구를 PoC 검증 항목과 파트너 연동 범위로 정리했습니다.",
            actions: [
              "오피스아워에 지원해 선정된 뒤 금융사 미팅, NDA 조율, 협력제안서와 실무팀용 기술 소개서 전달",
              "COMEUP 기업 조사와 매칭 신청, 미팅 후 5개 기업에 맞춤 자료와 데모·담당팀 연결 등 제안 전달",
              "제조업 고객 현장 미팅 후 4주 PoC 검증 범위 제안, 보안 파트너 연동안 작성",
            ],
            result: "2026년 12월 12일 기준 제안서 전달, 고객 검토와 후속 미팅 조율 단계. 금융사 실무팀 연결 요청",
          },
          {
            title: "영업·투자 CRM 개편과 거래 이력 정비",
            period: "2026.10 - 현재",
            context: "메일·미팅·일정에 흩어진 고객 이력과 후속 업무를 거래별로 연결하고 기회 등록 기준을 적용해야 했습니다.",
            role: "입사 전 CRM을 확장해 자료 수집·분류·검토, 회사 원장 연결과 거래·후속 업무 등록 흐름을 개편·배포했습니다.",
            actions: [
              "원장 정합성, 모바일·필터와 고객별 진행 화면 개선",
              "기업 44곳의 이력을 검토해 영업 기회 10건을 신규 등록하고 32곳을 추가 검토 대상으로 분류",
              "영업·투자·운영 접속 환경과 회사 로그인·사용 가이드 정비",
            ],
            result: "2026.11.01 기준 12건 중 기존 2건·신규 등록 10건 · 고객 접점과 후속 업무를 CRM에서 확인 가능",
          },
          {
            title: "한영 블로그 이전과 검수·발행 절차 구축",
            period: "2026.11 - 현재",
            context: "회사 사이트 안에서 콘텐츠를 제공하면서 기존 공유 링크와 발행 전 팀 검수 절차를 유지해야 했습니다.",
            role: "Ghost 공개 글 이전, 링크·RSS·언어 이동 처리와 초안·미리보기·Slack 승인 흐름을 구현했습니다.",
            actions: [
              "한영 공개 글 32개 이전과 리디렉션 대상 60개 검증",
              "기존 뉴스레터 링크·구독 해지 경로 복구",
              "비공개 미리보기·Slack 검수와 발행 승인 연결",
            ],
            result: "회사 사이트 내 한영 블로그 운영 · 발행 전 검수·승인 가능 · 기술 글 3주제를 한영 원고 6개로 반영",
          },
          {
            title: "Windows 원격접속 환경 이전",
            period: "2026.12.02 전환 완료",
            context: "사내 Windows 업무를 실물 PC로 이전하며 Mac 사용자의 원격접속과 사용자 간 접속 인계를 지원해야 했습니다.",
            role: "macOS용 원격접속 앱 개발, 초기 설치 검증, 연결 진단·재접속·인계 기능과 사용 문서를 담당했습니다.",
            actions: [
              "실물 Windows PC로 접속 환경 이전",
              "새 Mac에서 설치·접속 검증 후 팀에 사용법 공유",
            ],
            result: "기존 Windows 업무 환경 이전 · 2026.12.02 클라우드 Windows VM 1대 종료",
          },
        ],
      },
      {
        name: "하이퍼노바",
        period: "2026.07 - 2026.09",
        role: "Product Engineer · 헤이링(Heyring) AI",
        summary:
          "AI 전화 기반 언어 학습 제품에서 Flutter 모바일 앱, 학습 기능, 배포 파이프라인과 예약 통화 처리 인프라 개선 설계를 담당했습니다.",
        cases: [
          {
            title: "모바일 CI/CD와 빌드 과정 개선",
            period: "2026.07 - 2026.09",
            context:
              "수동 단계와 긴 대기 시간이 개발·검증 속도를 제한하고 있었습니다.",
            role: "입사 직후 모바일 CI/CD를 적용하고 캐시, 의존성 처리와 배포 흐름의 병목을 개선했습니다.",
            actions: [
              "Flutter 모바일 빌드·배포 자동화",
              "반복 작업과 대기 구간 축소",
              "팀의 검증·배포 흐름 표준화",
            ],
            result: "모바일 빌드 시간 21분대 → 6분대",
          },
          {
            title: "영어 중심 학습 경험을 일본어까지 확장",
            period: "2026.07 - 2026.09",
            context:
              "영어 전용 제품을 다른 언어와 개인화 학습으로 확장할 필요가 있었습니다.",
            role: "언어별 학습 흐름과 콘텐츠 속 표현을 저장·복습하는 모바일 경험을 개발했습니다.",
            actions: [
              "일본어 학습 지원 추가",
              "드래그 기반 단어·표현 저장",
              "저장한 표현의 반복 학습 흐름 구현",
            ],
            result: "지원 언어 확장 · 콘텐츠 소비와 개인 학습 데이터 연결",
          },
          {
            title: "예약 통화 처리 인프라 개선 설계",
            period: "2026.07 - 2026.09",
            context:
              "단일 EC2에서 API와 예약 통화 작업을 함께 처리해 자원은 남아도 커넥션 한도로 실행이 지연됐습니다.",
            role: "예약 생성, 통화 조건 판단과 실제 실행의 책임을 나누고 각 단계에 적합한 관리형 서비스를 조합했습니다.",
            actions: [
              "1분 주기 스케줄러와 디스패처 분리",
              "큐 기반 비동기 처리와 통화 실행 워커 설계",
              "API와 대량 통화 작업의 장애 영향 범위 분리",
            ],
            result:
              "스케줄러·디스패처·큐·워커 책임 분리 구조와 장애 격리 개선안 설계",
          },
        ],
      },
      {
        name: "화이트블록",
        period: "2021.12 - 2026.02",
        role: "Developer · Flutter·결제·키오스크·현장 시스템",
        summary:
          "서비스와 고객사가 없던 시점에 합류해 잇츠미를 출시하고 잇츠밀을 새로 구축했습니다. 외부 투자 없이 성장한 회사가 흑자 전환하는 시점까지 핵심 제품을 개발·운영했습니다.",
        cases: [
          {
            title: "잇츠미 - 2개월 만에 0→1 출시",
            period: "2021.12 - 2026.02",
            context:
              "첫 대학 고객을 확보하려면 짧은 기간 안에 실제 사용할 대학 생활 통합 서비스를 처음부터 만들어야 했습니다.",
            role: "Flutter 앱 구조와 핵심 기능을 구현해 iOS·Android 첫 버전을 출시하고 장기 운영과 확장을 담당했습니다.",
            actions: [
              "멤버십·포인트·쿠폰·EPAY 결제",
              "다중 환경·CI/CD·오류 추적",
              "대학별 요구사항을 공통 제품 구조에 반영",
            ],
            result:
              "2개월 내 출시 · 한국외대 첫 고객 · 2026년 2월 기준 두 제품 도입 대학 13곳",
          },
          {
            title: "잇츠밀 - 외부 연동 과제를 자체 제품으로 전환",
            period: "2022.02 - 2026.02",
            context:
              "외부 POS·키오스크 연동보다 직접 만드는 편이 확장성과 운영 효율에 유리하다고 판단했습니다.",
            role: "예정에 없던 제품을 처음부터 설계하고 Flutter 기반 POS·키오스크·매장 운영 클라이언트를 구축했습니다.",
            actions: [
              "POS·KDS·키오스크·상품·주문·매출 흐름",
              "결제 단말·프린터·NFC·스캐너 연동",
              "배포 자동화와 오류 추적",
            ],
            result:
              "2025년 여름 기준 도입 매장 100곳 이상, 설치 기기 300대 이상 · 흑자 전환 시점까지 개발·운영",
          },
        ],
      },
    ] as Company[],
    whiteblockExtra: [
      [
        "베리어프리 키오스크",
        "2024.10 - 2025.08",
        "접근성 요구사항 해석부터 기능 구현, 시험 대응과 검증서 발급까지 전 과정 리드",
        "시험평가기관 적합 판정 · NIA 검증시험 통과",
      ],
      [
        "WVCAT 통합 라이브러리",
        "2024.07 - 2025.04",
        "서로 다른 결제 단말 프로토콜을 확장 가능한 Android 인터페이스로 설계·구현",
        "NVCAT·WVCAT·JTNET·AppPos 4개 프로토콜 통합",
      ],
      [
        "현장 키오스크",
        "2024.05 · 2025",
        "치지직 팝업스토어와 KLPGA 대회의 결제·발권·현장 운영 흐름 개발",
        "FaceSign 얼굴인식과 현장 발권·결제 연결",
      ],
      [
        "윤잇·츄잉 앱",
        "2025.07 - 2025.11",
        "브랜드 커머스 앱과 결제·출결 앱의 클라이언트 및 외부 장비 연동",
        "PG·구독 결제·WVCAT·DeepPass 연동과 앱 출시",
      ],
    ],
    previous: [
      [
        "로플랫",
        "2021.02 - 2021.12",
        "Software Engineer",
        "Android 앱과 Flask 서버를 운영하고 지도·쿠폰·이벤트 기능, React Native SDK 샘플을 개발했습니다.",
      ],
      [
        "주식회사옷깃",
        "2019.12 - 2020.08",
        "Android Developer",
        "Android 개발자 1인으로 Kotlin 라이프로깅 앱 전체를 설계·구현했습니다.",
      ],
      [
        "에브리웨어",
        "2019.08 - 2019.10",
        "Android Developer",
        "Android 개발자 1인으로 딥러닝 기반 가상 피팅 사용자 앱을 구현했습니다.",
      ],
    ],
    external: [
      [
        "댓츠원 면접 AI",
        "2026.10 - 현재",
        "생활기록부 기반 질문, 음성·텍스트 답변, 피드백과 PDF 리포트를 제공하는 서비스를 개발하고 Cloud Run에서 운영",
        "화면을 새로 불러와도 작성 중인 답변을 보존하고, 결과 저장 실패 시 복구할 수 있도록 개선",
      ],
      [
        "댓츠원 입시 운영 DX 플랫폼",
        "2026.05 - 2026.10",
        "입시 컨설팅랩의 관리자 웹·학생용 PWA·내부 키오스크를 설계·개발",
        "학생·출결·좌석·학습 리포트를 한곳에서 관리하고, 학생 상담에 AI 보조 기능을 도입",
      ],
      [
        "한국외대 AI 학사 챗봇",
        "2026.08 - 현재 · 2026.09 PoC",
        "학칙 조항 검색과 출처 표시를 구현하고 회귀 테스트로 답변 품질을 검증",
        "2026년 9월 공개 2주 차 기준 일일 활성 사용자 약 80명, 하루 질문 약 300건 · PoC 진행 중",
      ],
      [
        "레인타운쿠폰",
        "2025.02 - 현재",
        "디자인, Flutter 앱, Firebase 백엔드, React 관리자 웹과 배포·운영 담당",
        "앱·백엔드·관리자 웹을 연결한 실제 서비스 지속 운영",
      ],
    ],
  },
  en: {
    title: "Impact Career Profile",
    intro:
      profile.summary.en,
    metrics: [
      ["7 years", "Product engineering"],
      ["FDE", "Current role"],
      ["Mobile·Web", "Connected to backend"],
      ["AI Security", "Agent·MCP runtime"],
    ],
    capabilities: [
      [
        "Technical customer adoption",
        "Own requirements, integration, validation and deployment across the adoption process, and feed customer needs back into the product.",
      ],
      [
        "Mobile product ownership",
        "Own Flutter iOS and Android architecture, features, delivery, and operational quality as one product.",
      ],
      [
        "Zero-to-one and scale",
        "Turn ambiguous requirements into a first launch, customer adoption, and long-term operations.",
      ],
      [
        "Execution across boundaries",
        "Connect web, backend, infrastructure, AI, and field hardware as the product problem requires.",
      ],
    ],
    labels: {
      context: "Context and Challenge",
      role: "Scope and Ownership",
      actions: "Key Actions",
      result: "Outcomes / Current Status",
      career: "Career by Company",
    },
    companies: [
      {
        name: "Pinta AI",
        period: "2026.10.12 - Present",
        role: "Forward Deployed Engineer (AI Security)",
        summary:
          "Lead the technical work for customer adoption. Turned company meetings into proposals with integration scopes and validation criteria. Built a Python SDK for a customer proof of concept and deployed it to Pinta production.",
        cases: [
          {
            title: "Python AgentRunner SDK and Production Deployment",
            period: "2026.10.12 - Present",
            context:
              "The customer's Python AgentRunner needed SDK integration to record execution and control tools through Pinta policies.",
            role: "Owned the sample test environment, SDK implementation, backend/console integration, deployment validation, and installation guidance.",
            actions: [
              "Built model/tool-call recording, masking, policy evaluation and blocking",
              "Validated regular/streaming responses and observed versus blocked console states",
              "Compared six synthetic customer-reported cases across three SDK versions and merged fixes",
            ],
            result:
              "Verified the Pinta production deployment on Nov 17–18 across three console views. Delivered the SDK to the customer. The updated package passed 92 tests after installation.",
          },
          {
            title: "Enterprise Outreach and Technical Proposals",
            period: "2026.10.12 - Present",
            context:
              "Companies needed a clear integration scope and validation criteria to evaluate the product after initial meetings.",
            role: "Applied to matchmaking programs, researched companies, and handled meetings and follow-ups. Defined PoC validation criteria and partner integration scope from their requirements.",
            actions: [
              "Selected for office hours. Met with a financial services firm, coordinated the NDA, and sent a partnership proposal and technical brief",
              "Researched COMEUP participants, requested meetings, and sent five companies tailored follow-ups proposing demos or team introductions",
              "Proposed a four-week PoC after a manufacturing-site meeting and drafted a security partner integration plan",
            ],
            result:
              "As of Dec 12, 2026, proposals were delivered and under review, with follow-up meetings being arranged. Requested an introduction to the financial firm's implementation team",
          },
          {
            title: "Sales/Investment CRM and Account Reconciliation",
            period: "2026.10 - Present",
            context: "Customer history and follow-ups were spread across emails, meetings, and calendars and needed consistent opportunity criteria.",
            role: "Extended the pre-employment CRM with data collection, review, account matching, deal stages, and follow-up workflows.",
            actions: [
              "Improved account consistency, mobile views, filters, and deal progress",
              "Reviewed 44 company records, added 10 new opportunities, and flagged 32 companies for further review",
              "Configured sales/investment/operations access, company login, and guides",
            ],
            result: "Nov 1, 2026 snapshot: two existing and ten newly registered opportunities · linked evidence and follow-up tasks",
          },
          {
            title: "Bilingual Blog Migration and Publishing Approval",
            period: "2026.11 - Present",
            context: "Company-site publishing needed to preserve shared links and support team review before publication.",
            role: "Migrated Ghost content and implemented redirects, RSS, language links, private previews, and Slack approval.",
            actions: [
              "Migrated 32 Korean/English posts and verified 60 redirect targets",
              "Restored newsletter links and unsubscribe paths",
              "Connected private previews to Slack review and publishing approval",
            ],
            result: "Bilingual company-site blog with review/approval · three technical topics published as six Korean/English articles",
          },
          {
            title: "Windows Remote-access Migration",
            period: "Migration completed 2026.12.02",
            context: "Moving Windows work to a physical PC required remote access and session handoff for Mac users.",
            role: "Built a macOS client with installation guidance, connection diagnostics, reconnection, and session handoff.",
            actions: [
              "Moved remote access to a physical Windows PC",
              "Validated installation on a new Mac and shared team instructions",
            ],
            result: "Windows work environment migrated · one cloud Windows VM shut down Dec 2, 2026",
          },
        ],
      },
      {
        name: "Hypernova",
        period: "2026.07 - 2026.09",
        role: "Product Engineer · Heyring AI",
        summary:
          "I shipped learning features in the Flutter app, improved the mobile build pipeline, and designed a new architecture for scheduled calls.",
        cases: [
          {
            title: "Mobile CI/CD and build improvement",
            period: "2026.07 - 2026.09",
            context:
              "Manual build steps and long waits slowed development and release verification.",
            role: "Introduced mobile CI/CD and removed bottlenecks in caching, dependencies, and delivery.",
            actions: [
              "Automated Flutter build and delivery",
              "Cut repeated work and standardized verification",
            ],
            result: "Mobile build time: about 21 minutes to about 6 minutes",
          },
          {
            title: "Expanded learning from English to Japanese",
            period: "2026.07 - 2026.09",
            context:
              "The English-only product needed multilingual and personalized learning.",
            role: "Built Japanese flows and save-and-review interactions for expressions.",
            actions: [
              "Added Japanese learning",
              "Connected saved expressions to repeated practice",
            ],
            result: "Expanded language support and personal learning data",
          },
          {
            title: "Design for scheduled-call processing",
            period: "2026.07 - 2026.09",
            context:
              "The API and scheduled-call jobs shared one EC2 instance; connection limits delayed execution.",
            role: "Separated scheduling, dispatch, queueing, and call execution across suitable managed services.",
            actions: [
              "Split the scheduler and dispatcher",
              "Designed queue-based workers and failure isolation",
            ],
            result:
              "Designed clearer ownership, scaling, and failure boundaries",
          },
        ],
      },
      {
        name: "Whiteblock",
        period: "2021.12 - 2026.02",
        role: "Developer · Flutter, payments, kiosks, field systems",
        summary:
          "Joined before a live service or customer existed, launched ItsMe, and created ItsMeal. Owned core product development until the bootstrapped company reached profitability.",
        cases: [
          {
            title: "ItsMe - zero-to-one launch in two months",
            period: "2021.12 - 2026.02",
            context:
              "The company needed a usable student platform quickly to secure its first university customer.",
            role: "Built the Flutter architecture and core flows, launched iOS and Android, and owned long-term expansion.",
            actions: [
              "Membership, points, coupons, and EPAY",
              "Multi-environment CI/CD and error tracking",
              "Absorbed university needs into a shared product",
            ],
            result:
              "Launched in two months · HUFS as first customer · 13 universities across both products by February 2026",
          },
          {
            title: "ItsMeal - turned integration into an in-house product",
            period: "2022.02 - 2026.02",
            context:
              "Building in-house was more scalable and operationally efficient than depending on external POS and kiosk integration.",
            role: "Designed the unplanned product from scratch and built Flutter POS, kiosk, and store-operation clients.",
            actions: [
              "POS, KDS, kiosk, catalog, orders, sales",
              "Terminals, printers, NFC, and scanners",
              "Delivery automation and error tracking",
            ],
            result:
              "100+ stores and 300+ installed devices in summer 2025 · owned core development and operations through profitability",
          },
        ],
      },
    ] as Company[],
    whiteblockExtra: [
      [
        "Barrier-free kiosk",
        "2024.10 - 2025.08",
        "Led accessibility interpretation, implementation, testing, and certification",
        "Passed testing-agency evaluation and NIA verification",
      ],
      [
        "WVCAT integration library",
        "2024.07 - 2025.04",
        "Designed a scalable Android interface for multiple terminal protocols",
        "Unified NVCAT, WVCAT, JTNET, and AppPos",
      ],
      [
        "Field kiosks",
        "2024.05 · 2025",
        "Built payment, issuing, and field operations for Chzzk pop-up and KLPGA",
        "Connected FaceSign, ticket issuing, and payments",
      ],
      [
        "Yooneat · Chewing apps",
        "2025.07 - 2025.11",
        "Built commerce and payment/attendance clients with hardware integrations",
        "PG, subscriptions, WVCAT, DeepPass, and app launches",
      ],
    ],
    previous: [
      [
        "Loplat",
        "2021.02 - 2021.12",
        "Software Engineer",
        "Operated Android and Flask; built maps, coupons, events, and a React Native SDK sample.",
      ],
      [
        "Otgit",
        "2019.12 - 2020.08",
        "Android Developer",
        "Designed and built the complete Kotlin life-logging app as the sole Android developer.",
      ],
      [
        "Everywear",
        "2019.08 - 2019.10",
        "Android Developer",
        "Built the Android client for a deep-learning virtual-fitting product as the sole Android developer.",
      ],
    ],
    external: [
      [
        "That'sOne AI Interview Practice",
        "2026.10 - Present",
        "Built and operate a Cloud Run app that uses school records to generate practice questions and provides feedback and PDF reports",
        "Preserved draft answers during refreshes and improved recovery after failed saves",
      ],
      [
        "That'sOne Admissions Operations Platform",
        "2026.05 - 2026.10",
        "Designed and built the lab's admin site, student PWA, and kiosk",
        "Unified student, attendance, seating, and learning records and added AI-assisted counseling",
      ],
      [
        "HUFS AI Academic Chatbot",
        "2026.08 - Present · PoC since 2026.09",
        "Built regulation retrieval and citations. Validated answers with regression tests",
        "About 80 DAU · about 300 daily questions in week two after the Sep 2026 launch · PoC ongoing",
      ],
      [
        "Raintown Coupon",
        "2025.02 - Present",
        "Own design, Flutter, Firebase backend, React admin, delivery, and operations",
        "Complete product operated as a live service",
      ],
    ],
  },
} as const;

function Header({ language }: { language: Language }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.name}>{profile.name[language]}</Text>
        <Text style={styles.role}>{profile.title[language]}</Text>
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
      </View>
    </View>
  );
}
function Footer({ language }: { language: Language }) {
  return (
    <DocumentFooter language={language} label={language === "ko" ? "성과 경력기술서" : "Impact Career Profile"} />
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
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageIntro}>{intro}</Text>
    </>
  );
}
function CompanyHeader({
  company,
  index,
}: {
  company: Company;
  index: string;
}) {
  return (
    <View style={styles.companyHeader}>
      <Text style={styles.eyebrow}>COMPANY {index}</Text>
      <View style={styles.companyTop}>
        <View>
          <Text style={styles.companyName}>{company.name}</Text>
          <Text style={styles.companyRole}>{company.role}</Text>
        </View>
        <Text style={styles.companyPeriod}>{company.period}</Text>
      </View>
      <Text style={styles.companySummary}>{company.summary}</Text>
    </View>
  );
}
function ProjectCase({
  item,
  labels,
}: {
  item: Case;
  labels: { context: string; role: string; actions: string; result: string };
}) {
  return (
    <View style={styles.project} wrap={false}>
      <View style={styles.projectHeader}>
        <Text style={styles.projectTitle}>{item.title}</Text>
        <Text style={styles.projectPeriod}>{item.period}</Text>
      </View>
      <Text style={styles.label}>{labels.context}</Text>
      <Text style={styles.context}>{item.context}</Text>
      <View style={styles.columns}>
        <View style={styles.column}>
          <Text style={styles.label}>{labels.role}</Text>
          <Text style={styles.body}>{item.role}</Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.label}>{labels.actions}</Text>
          {item.actions.map((action) => (
            <Text key={action} style={styles.bullet}>
              • {action}
            </Text>
          ))}
          <View style={styles.result}>
            <Text style={styles.label}>{labels.result}</Text>
            <Text style={styles.resultText}>{item.result}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
function Compact({
  item,
  roleLabel,
  resultLabel,
}: {
  item: readonly [string, string, string, string];
  roleLabel: string;
  resultLabel: string;
}) {
  return (
    <View style={styles.compact} wrap={false}>
      <Text style={styles.cardTitle}>{item[0]}</Text>
      <Text style={styles.compactMeta}>{item[1]}</Text>
      <Text style={styles.label}>{roleLabel}</Text>
      <Text style={styles.compactText}>{item[2]}</Text>
      <View style={styles.result}>
        <Text style={styles.label}>{resultLabel}</Text>
        <Text style={styles.resultText}>{item[3]}</Text>
      </View>
    </View>
  );
}

export default function ImpactCareerDocument({
  language,
}: {
  language: Language;
}) {
  const t = content[language];
  const career =
    language === "ko"
      ? [
          ["2026.10.12 - 현재", "Pinta AI", "AI Security FDE"],
          ["2026.07 - 2026.09", "하이퍼노바", "Product Engineer"],
          ["2021.12 - 2026.02", "화이트블록", "Developer"],
        ]
      : [
          ["2026.10.12 - Present", "Pinta AI", "AI Security FDE"],
          ["2026.07 - 2026.09", "Hypernova", "Product Engineer"],
          ["2021.12 - 2026.02", "Whiteblock", "Developer"],
        ];
  return (
    <Document
      title={`${profile.name[language]} - ${t.title}`}
      author={profile.name[language]}
    >
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <Heading
          eyebrow={t.title}
          title={
            language === "ko"
              ? "핵심 역량"
              : "Core Capabilities"
          }
          intro={t.intro}
        />
        <View style={styles.metricRow}>
          {t.metrics.map(([value, label]) => (
            <View key={label} style={styles.metric}>
              <Text style={styles.metricValue}>{value}</Text>
              <Text style={styles.metricLabel}>{label}</Text>
            </View>
          ))}
        </View>
        <View style={styles.grid}>
          {t.capabilities.map(([title, text]) => (
            <View key={title} style={styles.capability} wrap={false}>
              <Text style={styles.cardTitle}>{title}</Text>
              <Text style={styles.cardText}>{text}</Text>
            </View>
          ))}
        </View>
        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
          {t.labels.career}
        </Text>
        {career.map(([period, company, role]) => (
          <View key={company} style={styles.timelineItem}>
            <Text style={styles.timelinePeriod}>{period}</Text>
            <Text style={styles.timelineCompany}>{company}</Text>
            <Text style={styles.timelineRole}>{role}</Text>
          </View>
        ))}
        {t.previous.map(([name, period, role, text]) => (
          <View key={name} style={styles.timelineItem}>
            <Text style={styles.timelinePeriod}>{period}</Text>
            <Text style={styles.timelineCompany}>{name}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.timelineRole}>{role}</Text>
              <Text style={styles.cardText}>{text}</Text>
            </View>
          </View>
        ))}
        <Footer language={language} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <CompanyHeader company={t.companies[0]} index="01" />
        {t.companies[0].cases.slice(0, 2).map((item) => (
          <ProjectCase key={item.title} item={item} labels={t.labels} />
        ))}
        <Footer language={language} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <Heading
          eyebrow="COMPANY 01"
          title={language === "ko" ? "Pinta AI · 운영 시스템 개선" : "Pinta AI · Operational Systems"}
          intro={language === "ko"
            ? "합류 전에는 증빙 분류·서류 검산 도구와 초기 CRM을 구축했습니다. 합류 후에는 CRM을 개편하고 콘텐츠 발행과 사내 접속 환경을 개선했습니다."
            : "Before joining, I built tools for classifying records and checking application documents, along with the initial CRM. After joining, I expanded the CRM and improved publishing and internal access."}
        />
        <ProjectCase item={t.companies[0].cases[2]} labels={t.labels} />
        <View style={styles.grid}>
          {t.companies[0].cases.slice(3).map(({ title, period, role, result }) => (
            <Compact
              key={title}
              item={[title, period, role, result]}
              roleLabel={t.labels.role}
              resultLabel={t.labels.result}
            />
          ))}
        </View>
        <Text style={[styles.sectionTitle, { marginTop: 12 }]}>
          {language === "ko" ? "샌프란시스코 출장" : "San Francisco Business Trip"}
        </Text>
        <Text style={styles.body}>
          {language === "ko"
            ? "AI 에이전트·애플리케이션 보안 컨퍼런스에 참석하고 출장 종료 보고서를 제출했습니다."
            : "Attended conferences on AI agents and application security and submitted a post-trip report."}
        </Text>
        <Footer language={language} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <CompanyHeader company={t.companies[1]} index="02" />
        {t.companies[1].cases.map((item) => (
          <ProjectCase key={item.title} item={item} labels={t.labels} />
        ))}
        <Footer language={language} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <CompanyHeader company={t.companies[2]} index="03" />
        {t.companies[2].cases.map((item) => (
          <ProjectCase key={item.title} item={item} labels={t.labels} />
        ))}
        <Footer language={language} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <Heading
          eyebrow={
            language === "ko" ? "COMPANY 03 · 계속" : "COMPANY 03 · CONTINUED"
          }
          title={
            language === "ko"
              ? "화이트블록 · 확장 과제"
              : "Whiteblock · Expansion Work"
          }
          intro={
            language === "ko"
              ? "핵심 제품을 운영하면서 접근성 검증, 결제 프로토콜, 커머스 앱과 현장 키오스크까지 제품 범위를 확장했습니다."
              : "Expanded beyond the core products into accessibility verification, payment protocols, commerce apps, and field kiosks."
          }
        />
        <View style={styles.grid}>
          {t.whiteblockExtra.map((item) => (
            <Compact
              key={item[0]}
              item={item}
              roleLabel={t.labels.role}
              resultLabel={t.labels.result}
            />
          ))}
        </View>
        <Footer language={language} />
      </Page>
      <Page size="A4" style={styles.page}>
        <Header language={language} />
        <Heading
          eyebrow={language === "ko" ? "외부 프로젝트" : "CLIENT PROJECTS"}
          title={language === "ko" ? "교육·지역 매장 서비스" : "Education and Local Commerce"}
          intro={language === "ko"
            ? "교육과 지역 매장 운영에 쓰이는 웹·앱·AI 서비스를 개발하고 운영했습니다."
            : "Built and operated web, mobile, and AI products for education and local commerce."}
        />
        <View style={styles.grid}>
          {t.external.map((item) => (
            <Compact
              key={item[0]}
              item={item}
              roleLabel={t.labels.role}
              resultLabel={t.labels.result}
            />
          ))}
        </View>
        <View
          style={{
            marginTop: 12,
            paddingTop: 8,
            borderTop: "1px solid #CBD5E1",
          }}
        >
          <Text style={styles.label}>
            {language === "ko" ? "학력/수료" : "Education/Training"}
          </Text>
          <Text style={styles.body}>
            {language === "ko"
              ? "한국외국어대학교 컴퓨터공학부 재학 중 · 소프트웨어 마에스트로 9기"
              : "Hankuk University of Foreign Studies, Division of Computer Engineering · Software Maestro, 9th Cohort"}
          </Text>
        </View>
        <Footer language={language} />
      </Page>
    </Document>
  );
}
