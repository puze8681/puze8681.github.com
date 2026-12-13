import {
  Project,
  MajorProject,
  ProjectHighlight,
  BarrierFreeProject,
  ProjectImage,
  LocalizedData,
} from "./types";

// Slug 생성 함수
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// 잇츠밀 디자인 이미지
export const itsmealDesignImages = {
  pos: [
    { src: "/images/itsmeal/pos1.png", alt: "POS Main" },
    { src: "/images/itsmeal/pos2.png", alt: "POS Order" },
    { src: "/images/itsmeal/pos3.png", alt: "POS Payment" },
  ],
  kiosk: [
    { src: "/images/itsmeal/kiosk1.png", alt: "Kiosk Main" },
    { src: "/images/itsmeal/kiosk2.png", alt: "Kiosk Menu" },
    { src: "/images/itsmeal/kiosk3.png", alt: "Kiosk Options" },
    { src: "/images/itsmeal/kiosk4.png", alt: "Kiosk Payment" },
  ],
};

// 잇츠미 앱 디자인 이미지
export const itsmeDesignImages: ProjectImage[] = [
  { src: "/images/itsme/itsme1.png", alt: "ItsMe Screen 1" },
  { src: "/images/itsme/itsme2.png", alt: "ItsMe Screen 2" },
  { src: "/images/itsme/itsme3.png", alt: "ItsMe Screen 3" },
  { src: "/images/itsme/itsme4.png", alt: "ItsMe Screen 4" },
  { src: "/images/itsme/itsme5.png", alt: "ItsMe Screen 5" },
  { src: "/images/itsme/itsme6.png", alt: "ItsMe Screen 6" },
];

// 베리어프리 키오스크 링크
export const barrierFreeLinks = {
  landing: "https://barrierfree.itsme.id/",
  manual:
    "/files/itsmeal/붙임3_사용자 취급 설명서_(주)화이트블록_잇츠미 배리어프리 키오스크_ITSME-BK1.pdf",
};

// 베리어프리 키오스크 NIA 검증
export const barrierFreeProjectData: LocalizedData<BarrierFreeProject> = {
  ko: {
    title: "베리어프리 키오스크 NIA 검증",
    period: "10개월 (초도 미팅부터 검증서 발급까지)",
    certification: "NIA 한국지능정보사회진흥원 검증 통과",
    description:
      "시험평가기관 적합 판정 및 NIA(한국지능정보사회진흥원) 검증시험을 통과하여 검증서를 발급받은 베리어프리 키오스크입니다. 초도미팅부터 검증서 발급까지 전 과정을 리드하여 10개월간 개발을 진행했습니다.",
    features: [
      {
        category: "음성 안내 시스템",
        items: [
          "TTS 기반 전체 UI 음성 피드백",
          "페이지별 음성 안내 및 포커스 관리",
          "버튼/옵션 선택 시 실시간 음성 피드백",
          "결제 프로세스 단계별 음성 가이드",
        ],
      },
      {
        category: "시각 접근성",
        items: [
          "고대비 모드 (색상 반전, 외곽선 강화)",
          "화면 확대 기능",
          "폰트 크기 조절",
          "일러스트/아이콘 고대비 적용",
        ],
      },
      {
        category: "신체 접근성",
        items: [
          "낮은 자세 모드 (휠체어 사용자 대응)",
          "터치 영역 확대",
          "근접 센서 연동 (1m 이내 접근 감지)",
          "외곽선 두께 강화 (0.5→1, 1.5→2)",
        ],
      },
      {
        category: "검증 프로세스",
        items: [
          "시험평가기관 적합 판정",
          "NIA 검증시험 통과",
          "검증서 발급 완료",
          "전 과정 리드",
        ],
      },
    ],
  },
  en: {
    title: "Barrier-Free Kiosk NIA Certification",
    period: "10 months (initial meeting to certification)",
    certification: "NIA Korea Certification Passed",
    description:
      "A barrier-free kiosk that passed the NIA (National Information Society Agency) certification test. Led the entire process from initial meeting to certification issuance over 10 months.",
    features: [
      {
        category: "Voice Guidance",
        items: [
          "TTS-based full UI voice feedback",
          "Page-specific voice guide & focus management",
          "Real-time voice feedback on button/option selection",
          "Step-by-step voice guide for payment process",
        ],
      },
      {
        category: "Visual Accessibility",
        items: [
          "High contrast mode (color inversion, outline enhancement)",
          "Screen magnification",
          "Font size adjustment",
          "High contrast for illustrations/icons",
        ],
      },
      {
        category: "Physical Accessibility",
        items: [
          "Low-position UI mode for wheelchair users",
          "Enlarged touch areas",
          "Proximity sensor (1m detection)",
          "Enhanced outline thickness (0.5→1, 1.5→2)",
        ],
      },
      {
        category: "Certification Process",
        items: [
          "Test agency compliance approval",
          "NIA certification test passed",
          "Certificate issued",
          "Led entire process",
        ],
      },
    ],
  },
};

// 잇츠밀 주요 개발 내역
export const itsmealHighlightsData: LocalizedData<ProjectHighlight[]> = {
  ko: [
    {
      category: "키오스크 시스템",
      commits: "209+",
      features: [
        "베리어프리 키오스크 (NIA 검증 통과)",
        "다국어 지원 (한국어/영어/중국어)",
        "전화번호 멤버십 인증 및 NFC 카드 태그 인증",
        "포인트 분할결제 및 충전 기능",
        "알림톡 수신 기능 연동",
      ],
    },
    {
      category: "POS 시스템",
      commits: "145+",
      features: [
        "실물 카드 결제 모듈 연동 (NVCAT, WVCAT, JTNET)",
        "현금영수증 발행/취소",
        "매출 통계 및 정산서 기능",
        "듀얼 디스플레이 제어",
      ],
    },
    {
      category: "결제 시스템",
      commits: "430+",
      features: [
        "카드/바코드/QR 결제 처리",
        "Payco, 네이버페이, 위챗페이 연동",
        "멤버십 포인트/쿠폰 결제",
        "환불 및 망취소 로직",
      ],
    },
    {
      category: "하드웨어 연동",
      commits: "150+",
      features: [
        "영수증/식권 프린터 연동 (USB, 내장, Bluetooth)",
        "NFC 리더기 (ACR1252U, ACR1552)",
        "바코드/QR 스캐너",
        "듀얼 디스플레이 (K2, D2, T2s)",
      ],
    },
    {
      category: "CI/CD · 운영 도구",
      commits: "50+",
      features: [
        "GitHub Actions APK 자동 빌드 및 배포",
        "Slack 알림 (빌드 성공/실패)",
        "Sentry/Mixpanel 에러 추적",
        "버전 히스토리 관리",
      ],
    },
  ],
  en: [
    {
      category: "Kiosk System",
      commits: "209+",
      features: [
        "Barrier-free kiosk (NIA certified)",
        "Multi-language support (Korean/English/Chinese)",
        "Phone membership & NFC card authentication",
        "Point split payment & charging",
        "KakaoTalk notification integration",
      ],
    },
    {
      category: "POS System",
      commits: "145+",
      features: [
        "Card payment module integration (NVCAT, WVCAT, JTNET)",
        "Cash receipt issue/cancel",
        "Sales statistics & settlement reports",
        "Dual display control",
      ],
    },
    {
      category: "Payment System",
      commits: "430+",
      features: [
        "Card/Barcode/QR payment processing",
        "Payco, NaverPay, WeChatPay integration",
        "Membership point/coupon payment",
        "Refund & network cancel logic",
      ],
    },
    {
      category: "Hardware Integration",
      commits: "150+",
      features: [
        "Receipt/meal ticket printer (USB, built-in, Bluetooth)",
        "NFC reader (ACR1252U, ACR1552)",
        "Barcode/QR scanner",
        "Dual display (K2, D2, T2s)",
      ],
    },
    {
      category: "CI/CD & Operations Tooling",
      commits: "50+",
      features: [
        "GitHub Actions APK auto build & deploy",
        "Slack notifications (build success/failure)",
        "Sentry/Mixpanel error tracking",
        "Version history management",
      ],
    },
  ],
};

// 잇츠미 주요 개발 내역
export const itsmeHighlightsData: LocalizedData<ProjectHighlight[]> = {
  ko: [
    {
      category: "결제/장바구니",
      commits: "240+",
      features: [
        "장바구니 로직 전면 개선 (cart_bloc, local_cart_bloc)",
        "멤버십 포인트/쿠폰 결제 시스템",
        "오프라인 결제 및 네트워크 끊김 처리",
        "결제수단 동적 관리 (Cart Manager)",
      ],
    },
    {
      category: "멤버십 시스템",
      commits: "133+",
      features: [
        "멤버십 인증 및 포인트 적립",
        "쿠폰 사용/취소 로직",
        "멤버십별 할인 정책 적용",
        "바코드/QR 멤버십 처리",
      ],
    },
    {
      category: "CI/CD 구축",
      commits: "29+",
      features: [
        "Fastlane 배포 자동화 (iOS/Android)",
        "내부 테스터 배포 파이프라인",
        "빌드넘버 자동 증가",
        "멀티 환경 설정 (Dev/Staging/Prod)",
      ],
    },
    {
      category: "앱 개선",
      commits: "200+",
      features: [
        "딥링크 시스템 구현",
        "다국어(i18n) 지원 시스템",
        "Sentry 에러 추적 일원화",
        "GetX 충돌 해결 및 빌드 환경 업그레이드",
      ],
    },
  ],
  en: [
    {
      category: "Payment/Cart",
      commits: "240+",
      features: [
        "Cart logic overhaul (cart_bloc, local_cart_bloc)",
        "Membership point/coupon payment system",
        "Offline payment & network disconnect handling",
        "Dynamic payment method management (Cart Manager)",
      ],
    },
    {
      category: "Membership System",
      commits: "133+",
      features: [
        "Membership auth & point accumulation",
        "Coupon use/cancel logic",
        "Membership-specific discount policies",
        "Barcode/QR membership processing",
      ],
    },
    {
      category: "CI/CD Setup",
      commits: "29+",
      features: [
        "Fastlane deployment automation (iOS/Android)",
        "Internal tester deployment pipeline",
        "Auto build number increment",
        "Multi-environment config (Dev/Staging/Prod)",
      ],
    },
    {
      category: "App Improvements",
      commits: "200+",
      features: [
        "Deep link system implementation",
        "i18n multi-language support",
        "Sentry error tracking unification",
        "GetX conflict resolution & build upgrade",
      ],
    },
  ],
};

// 주요 프로젝트 데이터
export const majorProjectsData: LocalizedData<MajorProject[]> = {
  ko: [
    {
      id: 1,
      slug: "itsmeal",
      tag: "Flutter",
      title: "잇츠밀 - It's Meal",
      period: "2022.02 - 2026.02",
      description:
        "외부 POS·키오스크 연동을 검토한 뒤 잇츠미의 주문·결제와 매장 운영을 연결하는 잇츠밀을 자체 개발했습니다. 2025년 여름 기준 100개 이상 매장에 도입했고, 기기 300대 이상을 설치했습니다. 잇츠미·잇츠밀 도입 대학은 2026년 2월 퇴사 시점에 13곳이었습니다.",
      tech: ["Flutter", "Dart", "Sentry", "GitHub Actions", "Slack"],
      links: [],
      stats: {
        primary: "13개",
        primaryLabel: "도입 대학 · 2026.02",
        secondary: "100+",
        secondaryLabel: "도입 매장 · 2025년 여름",
        features: "설치 기기 300대 이상 · 2025년 여름",
      },
      hasDesignImages: true,
      hasHighlights: "itsmeal",
    },
    {
      id: 2,
      slug: "itsme",
      tag: "Flutter",
      title: "잇츠미 - It'sMe 2.0",
      period: "2021.12 - 2026.02",
      description:
        "고객사와 매출, 운영 중인 서비스가 없던 시기에 합류해 2개월 만에 Flutter 앱을 출시했습니다. 한국외국어대학교가 첫 고객사가 됐고, 2026년 2월 퇴사 시점에 잇츠미·잇츠밀 도입 대학은 13곳이었습니다. 외부 투자 없이 흑자 전환한 시점까지 핵심 제품의 개발과 운영을 맡았습니다.",
      tech: ["Flutter", "Dart", "Fastlane", "Firebase", "BLoC"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=id.itsme.mobile",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/kr/app/잇츠미-itsme/id1512735891",
        },
      ],
      stats: {
        primary: "9만+",
        primaryLabel: "전체 사용자 · 2025년 여름",
        secondary: "5만+",
        secondaryLabel: "월간 활성 사용자 · 2025년 여름",
        features: "13개 대학 · 2026.02",
      },
      hasAppDesignImages: true,
      hasHighlights: "itsme",
    },
  ],
  en: [
    {
      id: 1,
      slug: "itsmeal",
      tag: "Flutter",
      title: "ItsMeal - It's Meal",
      period: "2022.02 - 2026.02",
      description:
        "After evaluating external POS and kiosk systems, I built ItsMeal in-house to connect ItsMe's ordering and payments with store operations. ItsMeal reached 100+ stores and 300+ installed devices in summer 2025. The two products reached 13 universities by February 2026.",
      tech: ["Flutter", "Dart", "Sentry", "GitHub Actions", "Slack"],
      links: [],
      stats: {
        primary: "13",
        primaryLabel: "Universities · Feb 2026",
        secondary: "100+",
        secondaryLabel: "Stores · Summer 2025",
        features: "300+ installed devices · Summer 2025",
      },
      hasDesignImages: true,
      hasHighlights: "itsmeal",
    },
    {
      id: 2,
      slug: "itsme",
      tag: "Flutter",
      title: "ItsMe - It'sMe 2.0",
      period: "2021.12 - 2026.02",
      description:
        "I built and launched the Flutter app within two months of joining, when the company had no customers, revenue, or live service. Hankuk University of Foreign Studies became the first customer. ItsMe and ItsMeal reached 13 universities by my departure in February 2026. I owned core product development and operations until the company reached profitability without outside investment.",
      tech: ["Flutter", "Dart", "Fastlane", "Firebase", "BLoC"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=id.itsme.mobile",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/kr/app/잇츠미-itsme/id1512735891",
        },
      ],
      stats: {
        primary: "90K+",
        primaryLabel: "Total users · Summer 2025",
        secondary: "50K+",
        secondaryLabel: "Monthly active users · Summer 2025",
        features: "13 universities · Feb 2026",
      },
      hasAppDesignImages: true,
      hasHighlights: "itsme",
    },
  ],
};

// 기타 프로젝트 데이터
export const otherProjectsData: LocalizedData<Project[]> = {
  ko: [
    {
      id: 21,
      slug: "pinta-agent-sdk",
      tag: "회사 프로젝트 · FDE / AI Security",
      title: "Pinta AI 고객용 Python AgentRunner SDK",
      period: "2026.10 - 현재 · 2026.12.12 기준",
      description:
        "고객 PoC를 위해 Python AgentRunner용 SDK를 개발했습니다. 실행 기록과 정책 판정 결과를 Pinta 백엔드와 운영 콘솔에 연동한 뒤 Pinta 운영 환경에 배포했습니다. 고객에게 SDK와 설치 가이드를 전달하고, PoC 중 제보된 마스킹 문제를 재현해 개선했습니다.",
      tech: ["Python", "SDK", "Agent Runtime", "Policy Integration", "API Integration"],
      links: [{ label: "서비스", url: "https://pinta.sh/" }],
      features: [
        "고객 AgentRunner 샘플을 실행하는 테스트 환경 구성과 일반 응답·스트리밍 검증",
        "모델·도구 호출 기록, 민감정보 마스킹, 실행 전 정책 판정·차단 구현",
        "Audit Log·AI Assets·Incident Flow 3개 운영 콘솔 화면과 백엔드에 실행 기록 연동",
        "관찰 모드의 탐지와 차단 모드의 실제 실행 차단을 콘솔에 구분해 표시",
        "2026.11.17~18 Pinta 운영 환경 반영 확인 후 고객에게 SDK·설치 가이드·콘솔 접속 안내 전달",
        "고객 제보 기반 합성 입력 6건을 SDK 3개 버전에서 비교하고 마스킹 개선판 병합",
        "개선판 설치본 테스트 92개 통과와 검증 결과 고객 회신",
      ],
    },
    {
      id: 17,
      slug: "heyring-ai",
      tag: "Product Engineering",
      title: "헤이링(Heyring) AI",
      period: "2026.07 - 2026.09",
      description:
        "하이퍼노바의 AI 언어 학습 서비스입니다. Product Engineer로 합류한 직후 모바일 CI/CD를 적용해 빌드 시간을 21분대에서 6분대로 단축했고, 일본어 학습과 단어·표현 저장 기능을 출시했습니다. 예약 통화 처리의 병목을 줄이기 위한 인프라 개선도 설계했습니다.",
      tech: [
        "Flutter",
        "Dart",
        "CI/CD",
        "Queue",
        "Infrastructure",
        "Product Engineering",
      ],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=com.hypernovacorp.navatar_android",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/us/app/id6511246156",
        },
      ],
      features: [
        "모바일 CI/CD를 도입하고 빌드 시간을 21분대에서 6분대로 단축",
        "영어 전용 서비스에 일본어 학습 지원 추가",
        "단어·표현을 드래그해 저장하고 반복 학습하는 기능 개발",
        "1분 주기 스케줄러·판단/디스패처·큐·통화 실행 워커로 예약 통화 처리 역할 분리 설계",
        "Flutter 앱의 학습 기능·배포 개선과 예약 통화 처리 인프라 설계를 연결한 Product Engineering",
      ],
    },
    {
      id: 22,
      slug: "thats-one-interview-ai",
      tag: "외부 프로젝트 · AI / Product Engineering",
      title: "댓츠원 면접 AI",
      period: "2026.10 - 현재",
      description:
        "학생이 학교생활기록부를 바탕으로 대학 입시 면접을 연습하는 웹 서비스입니다. 활동별 맞춤 질문 생성부터 음성·텍스트 답변, AI 피드백과 PDF 리포트까지 개발하고 운영하고 있습니다.",
      tech: ["Gemini", "Cloud Speech-to-Text", "Cloud Run", "GitHub Actions"],
      links: [],
      features: [
        "학교생활기록부 PDF를 분석해 활동별 면접 질문을 만들고, 질문의 근거가 된 원문을 함께 표시",
        "텍스트와 음성 답변을 지원하고, 음성은 텍스트로 변환해 평가에 활용",
        "문항별 피드백을 제공하고, 연습 이력과 PDF 리포트에서 결과를 다시 확인할 수 있도록 구현",
        "Cloud Run에 배포하고, 화면을 새로 불러와도 작성 중인 답변이 유지되도록 개선. PDF 읽기 오류 진단과 결과 저장 실패 시 복구도 보완",
      ],
      images: [
        {
          src: "/images-pdf/thatsone/interview-report.png",
          alt: "댓츠원 면접 AI의 가상 샘플 연습 리포트",
        },
        {
          src: "/images/thatsone/interview-question.png",
          alt: "가상 학교생활기록부를 바탕으로 만든 면접 질문과 원문 확인 영역",
        },
      ],
    },
    {
      id: 18,
      slug: "thats-one",
      tag: "외부 프로젝트 · DX / Full-Stack",
      title: "댓츠원 - 입시 컨설팅랩 DX 플랫폼",
      period: "2026.05 - 2026.10",
      description:
        "대치동 입시 컨설팅랩의 운영 전반을 디지털 전환하는 통합 플랫폼입니다. 관리자 웹, 학생용 PWA, 내부 키오스크를 구축하고 실장이 진행하던 학생 상담 업무에 AI를 활용할 수 있도록 지원했습니다.",
      tech: [
        "Next.js",
        "React",
        "Spring Boot",
        "PostgreSQL",
        "PWA",
        "AI Automation",
      ],
      links: [],
      features: [
        "관리자 웹·학생용 PWA·내부 키오스크 통합 구축",
        "학생·출결·좌석·학습 리포트 등 학원 운영 시스템 개발",
        "입시 상담 프로세스의 AI 기반 전환",
        "운영 요구사항 정리부터 설계·개발·배포까지 수행",
      ],
      images: [
        {
          src: "/images/thatsone/kiosk-landing.png",
          alt: "댓츠원 내부 키오스크",
        },
      ],
    },
    {
      id: 19,
      slug: "hufs-ai-chatbot",
      tag: "외부 프로젝트 · AI / RAG",
      title: "한국외대 AI 학사 챗봇",
      period: "2026.08 - 현재 (2026.09 PoC)",
      description:
        "한국외국어대학교 전자규정집과 학사 데이터를 기반으로 학사 질문에 답변하고 근거 조항을 함께 제시하는 AI 챗봇입니다. 2026년 9월 공개 2주 차에 일일 활성 사용자 약 80명, 하루 질문 약 300건을 기록했습니다. PoC를 진행 중입니다.",
      tech: ["React", "TypeScript", "FastAPI", "RAG", "LLM", "Vector Search"],
      links: [{ label: "서비스", url: "https://chat.hufs.ac.kr/" }],
      features: [
        "2026년 9월 공개 2주 차 기준 일일 활성 사용자 약 80명, 하루 질문 약 300건",
        "검증된 Q&A와 학칙·규정 조항 검색을 함께 활용해 답변",
        "답변별 학칙·규정 근거 조항 인용",
        "낮은 신뢰도 답변의 직원 검토·승인 워크플로우",
        "질의 정규화와 회귀 테스트 기반 품질 검증",
      ],
      images: [
        {
          src: "/images/hufs-chatbot/og-image.png",
          alt: "한국외대 학사 안내 챗봇",
        },
      ],
    },
    {
      id: 20,
      slug: "pinta-ai-ax",
      tag: "합류 전 외부 프로젝트 · AX / Automation",
      title: "Pinta AI 내부 운영 AX",
      period: "2026.07 - 2026.09 · 합류 전",
      description:
        "Pinta AI 합류 전 외부 프로젝트로 부가세 증빙 수집·분류와 지원사업 서류 작성, 영업·투자 CRM 초기 구축을 수행했습니다. 설치 가이드와 사용자 피드백으로 예외 처리를 보완했습니다. 입사 후 CRM 개편과 클라우드 운영 전환은 Pinta AI 재직 경력에 별도로 정리했습니다.",
      tech: ["TypeScript", "Node.js", "PostgreSQL", "Playwright", "LLM"],
      links: [{ label: "Website", url: "https://pinta.sh/" }],
      features: [
        "카드 내역과 메일 증빙을 대조해 영수증 연결·확인 필요 거래 분류 자동화",
        "원거래가 명확한 취소·환불을 자동 판정하고 애매한 건 담당자 확인으로 분리",
        "회사 자료 기반 지원사업 신청서 작성·HWPX 출력·예산 검산 도구 구현",
        "영업·투자 CRM과 지출 대시보드 초기 구축 및 사용 피드백 반영",
        "프로젝트 협업을 거쳐 2026년 10월 AI Security FDE로 합류",
      ],
    },
    {
      id: 3,
      slug: "yunit",
      tag: "Flutter",
      title: "윤잇 - Yunit 브랜드 앱",
      period: "2025.08 - 2025.11",
      description:
        "윤잇 브랜드의 공식 모바일 앱입니다. PG 결제 연동, 구독 정기결제 시스템, 쿠폰 관리, 푸시 알림 설정 등 전체 커머스 기능을 개발했습니다.",
      tech: ["Flutter", "Dart", "PG결제", "FCM", "구독결제"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=co.whiteblock.yunit",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/kr/app/%EC%9C%A4%EC%9E%87-yunit/id6746188854",
        },
      ],
      commits: "71",
      images: [
        { src: "/images/yunit/yunit1.png", alt: "Yunit App 1" },
        { src: "/images/yunit/yunit2.png", alt: "Yunit App 2" },
        { src: "/images/yunit/yunit3.png", alt: "Yunit App 3" },
      ],
    },
    {
      id: 4,
      slug: "klpga-kiosk",
      tag: "Flutter",
      title: "KLPGA 입장권 키오스크",
      period: "2025.04 - 2025.08",
      description:
        "KLPGA 골프 대회의 현장 입장권 발권 키오스크입니다. 티켓 선택, 수량 관리, 재고 연동, 결제 처리까지 전체 발권 플로우를 개발했습니다.",
      tech: ["Flutter", "Dart", "Kiosk", "결제연동"],
      links: [],
      commits: "16",
      features: [
        "사전 협의된 KLPGA 4개 대회 현장 운영",
        "티켓 선택·재고 연동·결제·발권 플로우 개발",
      ],
      images: [
        { src: "/images/klpga/klpga1.png", alt: "KLPGA Kiosk 1" },
        { src: "/images/klpga/klpga2.png", alt: "KLPGA Kiosk 2" },
        { src: "/images/klpga/klpga3.png", alt: "KLPGA Kiosk 3" },
      ],
    },
    {
      id: 5,
      slug: "bankx",
      tag: "Flutter Windows",
      title: "BankX - Windows POS Agent",
      period: "2025.04 - 2025.08",
      description:
        "플레이플래닛 POS용 Windows 에이전트 앱입니다. 항상 위에 표시되는 플로팅 버튼 모드, USB 영수증 프린터 연동, 결제 내역 관리 기능을 제공합니다.",
      tech: ["Flutter", "Dart", "Windows", "ESC/POS", "Thermal Printer"],
      links: [],
      commits: "31",
      features: [
        "플로팅 버튼 모드 (Always on Top)",
        "USB 영수증 프린터 연동 (ESC/POS)",
        "한글 영수증 출력 (EUC-KR 인코딩)",
        "결제/환불 내역 관리",
      ],
      images: [
        { src: "/images/bankx/bankx1.png", alt: "BankX Main" },
        { src: "/images/bankx/bankx2.png", alt: "BankX History" },
        { src: "/images/bankx/bankx3.png", alt: "BankX Screen 3" },
      ],
    },
    {
      id: 6,
      slug: "raintown-coupon",
      tag: "Flutter / Web",
      title: "레인타운쿠폰",
      period: "2025.02 - 현재",
      description:
        "레인타운 쿠폰 서비스의 모바일 앱입니다. 디자인부터 Flutter 앱 개발, 배포, Firebase 기반 백엔드 연동까지 전체 개발을 담당했습니다.",
      tech: ["Flutter", "Dart", "Firebase", "React", "Next.js"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=kr.puze.couponmarket",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/kr/app/%EB%A0%88%EC%9D%B8%ED%83%80%EC%9A%B4-%EC%BF%A0%ED%8F%B0/id6749551786",
        },
      ],
      commits: "94",
      features: [
        "쿠폰 사용 시스템 (로그인/전화번호 인증)",
        "월별 매장당 1회 사용 제한",
        "PIN 코드 검증 및 재고 관리",
        "React 기반 관리자 웹 개발",
      ],
      images: [
        {
          src: "/images/raintown/raintown-mobile-1.jpeg",
          alt: "Raintown App 1",
        },
        {
          src: "/images/raintown/raintown-mobile-2.jpeg",
          alt: "Raintown App 2",
        },
        {
          src: "/images/raintown/raintown-mobile-3.jpeg",
          alt: "Raintown App 3",
        },
      ],
    },
    {
      id: 7,
      slug: "chewing",
      tag: "Android Native",
      title: "츄잉 - 학원 결제 솔루션",
      period: "2025.07 - 2025.09",
      description:
        "학원/교육기관용 결제 및 출결 관리 Android 앱입니다. Jetpack Compose 기반 UI, WVCAT 결제 모듈 연동, DeepPass 얼굴인식 결제를 지원합니다.",
      tech: ["Kotlin", "Jetpack Compose", "WVCAT", "DeepPass"],
      links: [],
      commits: "79",
      features: [
        "DeepPass 얼굴인식 결제",
        "WVCAT 결제 모듈 연동",
        "바코드 스캐너 연동",
        "출결 관리 및 전화번호 인증",
      ],
      images: [
        { src: "/images/chewing/chewing1.png", alt: "Chewing 1" },
        { src: "/images/chewing/chewing2.png", alt: "Chewing 2" },
        { src: "/images/chewing/chewing3.png", alt: "Chewing 3" },
      ],
    },
    {
      id: 8,
      slug: "wvcat",
      tag: "Android Module",
      title: "WVCAT - 결제 모듈 통합 라이브러리",
      period: "2024.07 - 2025.04",
      description:
        "나이스정보통신(NVCAT), 제이티넷(JTNET) 등 4개의 서로 다른 결제 단말기 프로토콜을 하나의 통합 인터페이스로 모듈화한 Android 라이브러리입니다.",
      tech: ["Kotlin", "Android Library", "결제 프로토콜"],
      links: [],
      commits: "61",
      features: [
        "NVCAT/WVCAT/JTNET/AppPos 4개 결제 모듈 통합",
        "카드/현금영수증/QR/카카오페이/위챗페이 지원",
        "망취소 로직 및 서명 입력 기능",
        "Provider 패턴 기반 확장 가능한 아키텍처",
      ],
    },
    {
      id: 9,
      slug: "chzzk-kiosk",
      tag: "Flutter",
      title: "치지직 팝업스토어 키오스크",
      period: "2024.04 - 2024.05",
      description:
        "네이버 치지직(Chzzk) 팝업스토어용 키오스크입니다. 치지직 브랜드 맞춤 UI, Face Sign 얼굴인식 결제, NR-100 시리얼 단말기 연동을 통한 잇츠미페이 결제 기능을 개발했습니다.",
      tech: ["Flutter", "Dart", "Face Sign", "Serial 통신"],
      links: [
        {
          label: "관련 기사",
          url: "https://fficial.naver.com/contentDetail/81",
        },
      ],
      commits: "59",
      features: [
        "치지직 브랜드 커스텀 UI/테마 개발",
        "Face Sign 얼굴인식 결제 연동",
        "NR-100 시리얼 단말기 잇츠미페이 연동",
        "영수증 없는 페이퍼리스 운영",
      ],
      images: [
        {
          src: "/images/chzzk/메인배너_로고시안_1_0416.png",
          alt: "Chzzk Banner",
        },
        { src: "/images/chzzk/Slide 16_9 - 2.png", alt: "Chzzk Kiosk 1" },
        { src: "/images/chzzk/Slide 16_9 - 9.png", alt: "Chzzk Kiosk 2" },
      ],
    },
    {
      id: 10,
      slug: "cashplace",
      tag: "Android / Flask",
      title: "캐시플레이스 - 리워드형 라이프스타일 앱",
      period: "2021.02 - 2021.12",
      description:
        "로플랫 재직 시 담당한 리워드형 라이프스타일 앱입니다. Android 앱과 Flask 서버 유지보수, 매장 상세 화면 동적 지도 UI, 룰렛 이벤트 웹뷰, 쿠폰 기능 등을 개발했습니다.",
      tech: ["Kotlin", "Flask", "Python", "WebView"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=com.loplat.cashplace",
        },
      ],
      images: [
        { src: "/images/cashplace/cashplace1.webp", alt: "CashPlace 1" },
        { src: "/images/cashplace/cashplace2.webp", alt: "CashPlace 2" },
        { src: "/images/cashplace/cashplace3.webp", alt: "CashPlace 3" },
      ],
    },
    {
      id: 11,
      slug: "okit",
      tag: "Android",
      title: "OKIT - 옷깃만 스쳐도 인연",
      period: "2019.12 - 2020.08",
      description:
        "Loplat SDK를 사용하여 방문한 장소를 기록하는 '라이프로깅' 서비스입니다. 같은 장소를 방문한 사용자를 매칭해주며 해당 장소에 대한 기록을 공유할 수 있습니다.",
      tech: ["Kotlin", "Firebase", "Google Maps", "Loplat SDK"],
      links: [
        {
          label: "관련 기사",
          url: "https://plus.hankyung.com/apps/newsinside.view?aid=202301206412d&category=&sns=y",
        },
      ],
      portfolioImages: [
        { src: "/images/okit/okit1.jpg", alt: "OKIT Portfolio 1" },
        { src: "/images/okit/okit2.jpg", alt: "OKIT Portfolio 2" },
      ],
    },
    {
      id: 12,
      slug: "athermo",
      tag: "Android",
      title: "에이써모 - 학원 등하원 출결 체온계",
      period: "2019.10 - 2019.12",
      description:
        "모바일 디바이스와 블루투스 방식의 RFID 출결 리더기, 체온계, NFC가 연동되어 출결 체크와 체온 측정을 동시에 할 수 있는 서비스입니다.",
      tech: ["Kotlin", "NFC", "Coroutine", "Retrofit"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=kr.co.amansystem.athermo",
        },
      ],
      portfolioImages: [
        { src: "/images/athermo/athermo1.jpg", alt: "Athermo Portfolio 1" },
        { src: "/images/athermo/athermo2.jpg", alt: "Athermo Portfolio 2" },
      ],
    },
    {
      id: 13,
      slug: "everywear",
      tag: "Android",
      title: "EVERYWEAR - 모든 옷을 입어보다",
      period: "2019.08 - 2019.10",
      description:
        "딥러닝을 통한 가상 피팅 서비스입니다. 사용자의 사진에 다양한 옷들을 골라서 입혀볼 수 있습니다.",
      tech: ["Kotlin", "Retrofit", "FCM", "Deep Learning"],
      links: [
        {
          label: "관련 기사",
          url: "https://m.blog.naver.com/sw_maestro/221565858967",
        },
      ],
      portfolioImages: [
        {
          src: "/images/everywear/everywear1.jpg",
          alt: "EVERYWEAR Portfolio 1",
        },
        {
          src: "/images/everywear/everywear2.jpg",
          alt: "EVERYWEAR Portfolio 2",
        },
      ],
    },
    {
      id: 14,
      slug: "dodamdodam",
      tag: "Android",
      title: "도담도담 - 꺼내 먹는 한국어",
      period: "2018.06 - 2018.11",
      description:
        "소프트웨어 마에스트로 연수 과정에서 진행한 프로젝트로 외국인을 위한 모바일 한국어 회화 학습 서비스입니다.",
      tech: ["Kotlin", "Retrofit", "Facebook API", "Chat Bot"],
      links: [
        {
          label: "YouTube",
          url: "https://www.youtube.com/watch?v=SdISusebco8",
        },
        {
          label: "관련 기사",
          url: "https://m.blog.naver.com/sw_maestro/221321798349",
        },
      ],
      portfolioImages: [
        {
          src: "/images/dodamdodam/dodamdodam1.jpg",
          alt: "Dodamdodam Portfolio 1",
        },
        {
          src: "/images/dodamdodam/dodamdodam2.jpg",
          alt: "Dodamdodam Portfolio 2",
        },
      ],
    },
    {
      id: 15,
      slug: "petfeed",
      tag: "PM / 기획",
      title: "PetFeed - 너와 나의 반려동물",
      period: "2018.05 - 2018.10",
      description:
        "반려동물 미디어를 공유하는 반려동물 SNS입니다. Material Design 2.0을 디자인 가이드로 UX를 설계했습니다.",
      tech: ["Android", "iOS", "Material Design 2.0"],
      links: [
        {
          label: "관련 기사",
          url: "https://www.opinionnews.co.kr/news/articleView.html?idxno=11957",
        },
      ],
      pdfFile: "/files/petfeed/PetFeed_발표.pdf",
      portfolioImages: [
        { src: "/images/petfeed/petfeed1.jpg", alt: "PetFeed Portfolio 1" },
        { src: "/images/petfeed/petfeed2.jpg", alt: "PetFeed Portfolio 2" },
      ],
    },
    {
      id: 16,
      slug: "safe-neck",
      tag: "iOS",
      title: "Safe Neck - 자세 교정 솔루션",
      period: "2017.05 - 2017.10",
      description:
        "올바른 자세 습관을 도와주는 IoT 자세 교정 솔루션으로 SK 스마틴 앱 챌린지 2017 대회의 IoT 부문에서 장려상을 수상하였습니다.",
      tech: ["Swift", "Alamofire", "Bluetooth 4.0", "IoT"],
      links: [],
      portfolioImages: [
        { src: "/images/safeneck/safeneck1.jpg", alt: "Safe Neck Portfolio 1" },
        { src: "/images/safeneck/safeneck2.jpg", alt: "Safe Neck Portfolio 2" },
      ],
    },
  ],
  en: [
    {
      id: 21,
      slug: "pinta-agent-sdk",
      tag: "Company Project · FDE / AI Security",
      title: "Pinta AI Customer Python AgentRunner SDK",
      period: "2026.10 - Present · as of Dec 12, 2026",
      description:
        "Built a Python AgentRunner SDK for a customer PoC. Connected execution logs and policy decisions to Pinta's backend and console, then deployed the integration to Pinta production. Delivered the SDK and installation guide to the customer and reproduced and fixed masking issues reported during the PoC.",
      tech: ["Python", "SDK", "Agent Runtime", "Policy Integration", "API Integration"],
      links: [{ label: "Service", url: "https://pinta.sh/" }],
      features: [
        "Built a test environment for the customer sample and validated regular and streaming responses",
        "Implemented model/tool-call recording, sensitive-data masking, and pre-execution policy evaluation and blocking",
        "Connected execution records to the backend and three console views: Audit Log, AI Assets, and Incident Flow",
        "Distinguished observed detections from actions actually blocked in the console",
        "Verified Pinta production updates on Nov 17-18, 2026, then delivered the SDK, installation guide, and console-access instructions",
        "Compared six synthetic customer-reported cases across three SDK versions and merged masking fixes",
        "Passed 92 tests against the installed updated package and sent validation results to the customer",
      ],
    },
    {
      id: 17,
      slug: "heyring-ai",
      tag: "Product Engineering",
      title: "Heyring AI",
      period: "2026.07 - 2026.09",
      description:
        "Hypernova's AI language-learning service. Immediately after joining as a Product Engineer, I introduced mobile CI/CD and cut build time from about 21 minutes to about 6 minutes, shipped Japanese learning and drag-to-save vocabulary features, and designed an improved scheduled-call architecture.",
      tech: [
        "Flutter",
        "Dart",
        "CI/CD",
        "Queue",
        "Infrastructure",
        "Product Engineering",
      ],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=com.hypernovacorp.navatar_android",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/us/app/id6511246156",
        },
      ],
      features: [
        "Introduced mobile CI/CD and cut build time from about 21 minutes to about 6 minutes",
        "Expanded the English-only experience to Japanese learning",
        "Built drag-to-save and study flows for words and expressions",
        "Designed a scheduled-call architecture separating scheduler, decision/dispatcher, queue, and call-execution workers",
        "Product engineering connecting Flutter learning features and delivery improvements with scheduled-call infrastructure design",
      ],
    },
    {
      id: 22,
      slug: "thats-one-interview-ai",
      tag: "Client Project · AI / Product Engineering",
      title: "That'sOne AI Interview Practice",
      period: "2026.10 - Present",
      description:
        "I build and operate a web app that helps students prepare for university admissions interviews using their school records. It generates questions about their activities, accepts spoken and written answers, and provides AI feedback and PDF reports.",
      tech: ["Gemini", "Cloud Speech-to-Text", "Cloud Run", "GitHub Actions"],
      links: [],
      features: [
        "Generate questions from a school-record PDF and show the source passage behind each question",
        "Support written and spoken answers, with speech-to-text for evaluation",
        "Provide feedback by question, practice history, and downloadable PDF reports",
        "Manage Cloud Run releases, preserve drafts during app refreshes, and improve PDF error diagnostics and result recovery",
      ],
      images: [
        {
          src: "/images-pdf/thatsone/interview-report.png",
          alt: "That'sOne interview practice report using synthetic data",
        },
        {
          src: "/images/thatsone/interview-question.png",
          alt: "Interview question and source reference from a synthetic school record",
        },
      ],
    },
    {
      id: 18,
      slug: "thats-one",
      tag: "Client Project · DX / Full-Stack",
      title: "That's One - Admissions Consulting DX Platform",
      period: "2026.05 - 2026.10",
      description:
        "An integrated platform digitizing operations for an admissions consulting lab in Daechi-dong. Built an admin web app, a student PWA, and an internal kiosk, and added AI support for student counseling.",
      tech: [
        "Next.js",
        "React",
        "Spring Boot",
        "PostgreSQL",
        "PWA",
        "AI Automation",
      ],
      links: [],
      features: [
        "Integrated admin web, student PWA, and internal kiosk",
        "Student, attendance, seating, and learning report operations",
        "AI-assisted transformation of the admissions counseling process",
        "End-to-end delivery from requirements and architecture to deployment",
      ],
      images: [
        {
          src: "/images/thatsone/kiosk-landing.png",
          alt: "That's One internal kiosk",
        },
      ],
    },
    {
      id: 19,
      slug: "hufs-ai-chatbot",
      tag: "Client Project · AI / RAG",
      title: "HUFS AI Academic Chatbot",
      period: "2026.08 - Present (PoC since 2026.09)",
      description:
        "An AI chatbot that answers academic questions using HUFS regulations and academic data, with citations to the relevant provisions. It recorded about 80 daily active users and 300 questions per day in its second week after the September 2026 launch. The PoC is ongoing.",
      tech: ["React", "TypeScript", "FastAPI", "RAG", "LLM", "Vector Search"],
      links: [{ label: "Service", url: "https://chat.hufs.ac.kr/" }],
      features: [
        "About 80 daily active users and 300 questions per day in week two after the September 2026 launch",
        "Combines verified Q&A with retrieval from academic regulations",
        "Regulation and policy citations attached to each answer",
        "Staff review and approval workflow for low-confidence answers",
        "Quality validation through query normalization and regression tests",
      ],
      images: [
        {
          src: "/images/hufs-chatbot/og-image.png",
          alt: "HUFS academic information chatbot",
        },
      ],
    },
    {
      id: 20,
      slug: "pinta-ai-ax",
      tag: "Pre-Employment Client Project · AX / Automation",
      title: "Pinta AI Internal Operations AX",
      period: "2026.07 - 2026.09 · pre-employment",
      description:
        "A pre-employment project covering tax-evidence collection and classification, application-document generation, and the initial sales/investment CRM. Improved exception handling through installation guidance and user feedback. Post-hire CRM improvements and cloud migration are described under Pinta AI employment.",
      tech: ["TypeScript", "Node.js", "PostgreSQL", "Playwright", "LLM"],
      links: [{ label: "Website", url: "https://pinta.sh/" }],
      features: [
        "Matched card transactions to email receipts and classified transactions needing review",
        "Automatically resolved unambiguous cancellations/refunds and routed uncertain cases to human review",
        "Built application-document generation, HWPX export, and budget validation tools using company materials",
        "Built the initial sales/investment CRM and expense dashboard and incorporated user feedback",
        "Joined Pinta AI as an AI Security FDE in October 2026 after the project collaboration",
      ],
    },
    {
      id: 3,
      slug: "yunit",
      tag: "Flutter",
      title: "Yooneat - Yunit Brand App",
      period: "2025.08 - 2025.11",
      description:
        "Official mobile app for Yooneat brand. Developed full commerce features including PG payment integration, subscription billing system, coupon management, and push notification settings.",
      tech: ["Flutter", "Dart", "PG Payment", "FCM", "Subscription"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=co.whiteblock.yunit",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/kr/app/%EC%9C%A4%EC%9E%87-yunit/id6746188854",
        },
      ],
      commits: "71",
      images: [
        { src: "/images/yunit/yunit1.png", alt: "Yunit App 1" },
        { src: "/images/yunit/yunit2.png", alt: "Yunit App 2" },
        { src: "/images/yunit/yunit3.png", alt: "Yunit App 3" },
      ],
    },
    {
      id: 4,
      slug: "klpga-kiosk",
      tag: "Flutter",
      title: "KLPGA Ticket Kiosk",
      period: "2025.04 - 2025.08",
      description:
        "On-site ticket issuing kiosk for KLPGA golf tournaments. Developed the entire ticketing flow including ticket selection, quantity management, inventory sync, and payment processing.",
      tech: ["Flutter", "Dart", "Kiosk", "Payment Integration"],
      links: [],
      commits: "16",
      features: [
        "On-site operation for four pre-agreed KLPGA tournaments",
        "Ticket selection, inventory sync, payment, and issuing flow",
      ],
      images: [
        { src: "/images/klpga/klpga1.png", alt: "KLPGA Kiosk 1" },
        { src: "/images/klpga/klpga2.png", alt: "KLPGA Kiosk 2" },
        { src: "/images/klpga/klpga3.png", alt: "KLPGA Kiosk 3" },
      ],
    },
    {
      id: 5,
      slug: "bankx",
      tag: "Flutter Windows",
      title: "BankX - Windows POS Agent",
      period: "2025.04 - 2025.08",
      description:
        "Windows agent app for PlayPlanet POS. Provides always-on-top floating button mode, USB receipt printer integration, and payment history management.",
      tech: ["Flutter", "Dart", "Windows", "ESC/POS", "Thermal Printer"],
      links: [],
      commits: "31",
      features: [
        "Floating button mode (Always on Top)",
        "USB receipt printer integration (ESC/POS)",
        "Korean receipt printing (EUC-KR encoding)",
        "Payment/refund history management",
      ],
      images: [
        { src: "/images/bankx/bankx1.png", alt: "BankX Main" },
        { src: "/images/bankx/bankx2.png", alt: "BankX History" },
        { src: "/images/bankx/bankx3.png", alt: "BankX Screen 3" },
      ],
    },
    {
      id: 6,
      slug: "raintown-coupon",
      tag: "Flutter / Web",
      title: "Raintown Coupon",
      period: "2025.02 - Present",
      description:
        "Mobile app for Raintown coupon service. Handled entire development from design to Flutter app development, deployment, and Firebase backend integration.",
      tech: ["Flutter", "Dart", "Firebase", "React", "Next.js"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=kr.puze.couponmarket",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/kr/app/%EB%A0%88%EC%9D%B8%ED%83%80%EC%9A%B4-%EC%BF%A0%ED%8F%B0/id6749551786",
        },
      ],
      commits: "94",
      features: [
        "Coupon system (login/phone verification)",
        "Once per store per month limit",
        "PIN code verification & inventory management",
        "React-based admin web development",
      ],
      images: [
        {
          src: "/images/raintown/raintown-mobile-1.jpeg",
          alt: "Raintown App 1",
        },
        {
          src: "/images/raintown/raintown-mobile-2.jpeg",
          alt: "Raintown App 2",
        },
        {
          src: "/images/raintown/raintown-mobile-3.jpeg",
          alt: "Raintown App 3",
        },
      ],
    },
    {
      id: 7,
      slug: "chewing",
      tag: "Android Native",
      title: "Chewing - Academy Payment Solution",
      period: "2025.07 - 2025.09",
      description:
        "Payment and attendance management Android app for academies/educational institutions. Features Jetpack Compose UI, WVCAT payment module, and DeepPass facial recognition payment.",
      tech: ["Kotlin", "Jetpack Compose", "WVCAT", "DeepPass"],
      links: [],
      commits: "79",
      features: [
        "DeepPass facial recognition payment",
        "WVCAT payment module integration",
        "Barcode scanner integration",
        "Attendance management & phone verification",
      ],
      images: [
        { src: "/images/chewing/chewing1.png", alt: "Chewing 1" },
        { src: "/images/chewing/chewing2.png", alt: "Chewing 2" },
        { src: "/images/chewing/chewing3.png", alt: "Chewing 3" },
      ],
    },
    {
      id: 8,
      slug: "wvcat",
      tag: "Android Module",
      title: "WVCAT - Payment Module Library",
      period: "2024.07 - 2025.04",
      description:
        "Android library that unifies 4 different payment terminal protocols (NICE NVCAT, JTNET, etc.) into a single integrated interface.",
      tech: ["Kotlin", "Android Library", "Payment Protocol"],
      links: [],
      commits: "61",
      features: [
        "Unified 4 payment modules (NVCAT/WVCAT/JTNET/AppPos)",
        "Card/Cash receipt/QR/KakaoPay/WeChatPay support",
        "Network cancel logic & signature input",
        "Provider pattern-based extensible architecture",
      ],
    },
    {
      id: 9,
      slug: "chzzk-kiosk",
      tag: "Flutter",
      title: "Chzzk Popup Store Kiosk",
      period: "2024.04 - 2024.05",
      description:
        "Kiosk for Naver Chzzk popup store. Developed Chzzk brand custom UI, Face Sign facial recognition payment, and ItsmePay payment via NR-100 serial terminal.",
      tech: ["Flutter", "Dart", "Face Sign", "Serial Communication"],
      links: [
        {
          label: "Related Article",
          url: "https://fficial.naver.com/contentDetail/81",
        },
      ],
      commits: "59",
      features: [
        "Chzzk brand custom UI/theme",
        "Face Sign facial recognition payment",
        "NR-100 serial terminal ItsmePay integration",
        "Paperless operation (no receipts)",
      ],
      images: [
        {
          src: "/images/chzzk/메인배너_로고시안_1_0416.png",
          alt: "Chzzk Banner",
        },
        { src: "/images/chzzk/Slide 16_9 - 2.png", alt: "Chzzk Kiosk 1" },
        { src: "/images/chzzk/Slide 16_9 - 9.png", alt: "Chzzk Kiosk 2" },
      ],
    },
    {
      id: 10,
      slug: "cashplace",
      tag: "Android / Flask",
      title: "CashPlace - Reward Lifestyle App",
      period: "2021.02 - 2021.12",
      description:
        "Reward-based lifestyle app maintained during Loplat tenure. Developed Android app and Flask server maintenance, dynamic map UI for store details, roulette event webview, and coupon features.",
      tech: ["Kotlin", "Flask", "Python", "WebView"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=com.loplat.cashplace",
        },
      ],
      images: [
        { src: "/images/cashplace/cashplace1.webp", alt: "CashPlace 1" },
        { src: "/images/cashplace/cashplace2.webp", alt: "CashPlace 2" },
        { src: "/images/cashplace/cashplace3.webp", alt: "CashPlace 3" },
      ],
    },
    {
      id: 11,
      slug: "okit",
      tag: "Android",
      title: "OKIT - Life Logging Service",
      period: "2019.12 - 2020.08",
      description:
        "Life logging service using Loplat SDK to record visited places. Matches users who visited the same locations and allows sharing records about those places.",
      tech: ["Kotlin", "Firebase", "Google Maps", "Loplat SDK"],
      links: [
        {
          label: "Related Article",
          url: "https://plus.hankyung.com/apps/newsinside.view?aid=202301206412d&category=&sns=y",
        },
      ],
      portfolioImages: [
        { src: "/images/okit/okit1.jpg", alt: "OKIT Portfolio 1" },
        { src: "/images/okit/okit2.jpg", alt: "OKIT Portfolio 2" },
      ],
    },
    {
      id: 12,
      slug: "athermo",
      tag: "Android",
      title: "Athermo - Academy Attendance Thermometer",
      period: "2019.10 - 2019.12",
      description:
        "Service that enables simultaneous attendance check and temperature measurement by integrating mobile device with Bluetooth RFID attendance reader, thermometer, and NFC.",
      tech: ["Kotlin", "NFC", "Coroutine", "Retrofit"],
      links: [
        {
          label: "Play Store",
          url: "https://play.google.com/store/apps/details?id=kr.co.amansystem.athermo",
        },
      ],
      portfolioImages: [
        { src: "/images/athermo/athermo1.jpg", alt: "Athermo Portfolio 1" },
        { src: "/images/athermo/athermo2.jpg", alt: "Athermo Portfolio 2" },
      ],
    },
    {
      id: 13,
      slug: "everywear",
      tag: "Android",
      title: "EVERYWEAR - Virtual Fitting Service",
      period: "2019.08 - 2019.10",
      description:
        "Virtual fitting service using deep learning. Users can try on various clothes on their photos.",
      tech: ["Kotlin", "Retrofit", "FCM", "Deep Learning"],
      links: [
        {
          label: "Related Article",
          url: "https://m.blog.naver.com/sw_maestro/221565858967",
        },
      ],
      portfolioImages: [
        {
          src: "/images/everywear/everywear1.jpg",
          alt: "EVERYWEAR Portfolio 1",
        },
        {
          src: "/images/everywear/everywear2.jpg",
          alt: "EVERYWEAR Portfolio 2",
        },
      ],
    },
    {
      id: 14,
      slug: "dodamdodam",
      tag: "Android",
      title: "Dodamdodam - Korean Learning App",
      period: "2018.06 - 2018.11",
      description:
        "Mobile Korean conversation learning service for foreigners, developed during Software Maestro training program.",
      tech: ["Kotlin", "Retrofit", "Facebook API", "Chat Bot"],
      links: [
        {
          label: "YouTube",
          url: "https://www.youtube.com/watch?v=SdISusebco8",
        },
        {
          label: "Related Article",
          url: "https://m.blog.naver.com/sw_maestro/221321798349",
        },
      ],
      portfolioImages: [
        {
          src: "/images/dodamdodam/dodamdodam1.jpg",
          alt: "Dodamdodam Portfolio 1",
        },
        {
          src: "/images/dodamdodam/dodamdodam2.jpg",
          alt: "Dodamdodam Portfolio 2",
        },
      ],
    },
    {
      id: 15,
      slug: "petfeed",
      tag: "PM / Planning",
      title: "PetFeed - Pet SNS",
      period: "2018.05 - 2018.10",
      description:
        "Pet SNS for sharing pet media. Designed UX using Material Design 2.0 as design guide.",
      tech: ["Android", "iOS", "Material Design 2.0"],
      links: [
        {
          label: "Related Article",
          url: "https://www.opinionnews.co.kr/news/articleView.html?idxno=11957",
        },
      ],
      pdfFile: "/files/petfeed/PetFeed_발표.pdf",
      portfolioImages: [
        { src: "/images/petfeed/petfeed1.jpg", alt: "PetFeed Portfolio 1" },
        { src: "/images/petfeed/petfeed2.jpg", alt: "PetFeed Portfolio 2" },
      ],
    },
    {
      id: 16,
      slug: "safe-neck",
      tag: "iOS",
      title: "Safe Neck - Posture Correction Solution",
      period: "2017.05 - 2017.10",
      description:
        "IoT posture correction solution for healthy posture habits. Won Encouragement Award in IoT category at SK Smarteen App Challenge 2017.",
      tech: ["Swift", "Alamofire", "Bluetooth 4.0", "IoT"],
      links: [],
      portfolioImages: [
        { src: "/images/safeneck/safeneck1.jpg", alt: "Safe Neck Portfolio 1" },
        { src: "/images/safeneck/safeneck2.jpg", alt: "Safe Neck Portfolio 2" },
      ],
    },
  ],
};

// 모든 프로젝트 통합 (slug로 조회용)
export function getAllProjects(language: "ko" | "en"): Project[] {
  const isKo = language === "ko";
  const accessibility = barrierFreeProjectData[language];
  const kioskProject: Project = {
    id: 23,
    slug: "barrier-free-kiosk",
    title: accessibility.title,
    tag: isKo ? "화이트블록 · 접근성" : "Whiteblock · Accessibility",
    period: "2024.10 - 2025.08",
    description: accessibility.description,
    tech: ["Flutter", "TTS", "Kiosk"],
    features: [
      isKo ? "접근성 지표 47개 적합 판정" : "Met 47 accessibility criteria",
      ...accessibility.features.flatMap((feature) => feature.items),
    ],
    links: [
      { label: isKo ? "제품 소개" : "Product site", url: barrierFreeLinks.landing },
      { label: isKo ? "사용 설명서 PDF" : "User manual PDF", url: barrierFreeLinks.manual },
    ],
  };
  const projects = otherProjectsData[language];
  const recentProjects = projects.filter(
    (project) => project.id >= 17 && project.slug !== "pinta-agent-sdk",
  );
  const companyAndEarlierProjects = projects.filter(
    (project) => project.id < 17 || project.slug === "pinta-agent-sdk",
  );
  return [
    ...[...majorProjectsData[language]].reverse(),
    ...recentProjects,
    kioskProject,
    ...companyAndEarlierProjects,
  ];
}

export function getProjectBySlug(
  slug: string,
  language: "ko" | "en",
): Project | undefined {
  return getAllProjects(language).find((p) => p.slug === slug);
}

// 프로젝트 섹션 텍스트
export const projectSectionTexts: LocalizedData<{
  label: string;
  title: string;
  description: string;
  otherProjects: string;
  productDesign: string;
  appDesign: string;
  posSystem: string;
  kiosk: string;
  screens: string;
  devPeriod: string;
  commits: string;
  download: string;
  presentation: string;
  userManual: string;
  landingPage: string;
  relatedArticle: string;
  viewDetails: string;
}> = {
  ko: {
    label: "Projects",
    title: "전체 프로젝트",
    description:
      "대표 작업 외에도 제품 개발의 범위와 깊이를 보여주는 회사·외부 프로젝트",
    otherProjects: "기타 프로젝트",
    productDesign: "제품 디자인",
    appDesign: "앱 디자인",
    posSystem: "POS 시스템",
    kiosk: "키오스크",
    screens: "개 화면",
    devPeriod: "개발 기간",
    commits: "commits",
    download: "다운로드",
    presentation: "발표자료",
    userManual: "사용자 취급 설명서",
    landingPage: "제품 랜딩페이지",
    relatedArticle: "관련 기사",
    viewDetails: "상세 보기",
  },
  en: {
    label: "Projects",
    title: "All Projects",
    description:
      "Company and external projects that show the range and depth of my product work beyond the selected cases above",
    otherProjects: "Other Projects",
    productDesign: "Product Design",
    appDesign: "App Design",
    posSystem: "POS System",
    kiosk: "Kiosk",
    screens: " screens",
    devPeriod: "Dev Period",
    commits: "commits",
    download: "Download",
    presentation: "Presentation",
    userManual: "User Manual",
    landingPage: "Product Landing Page",
    relatedArticle: "Related Article",
    viewDetails: "View Details",
  },
};
