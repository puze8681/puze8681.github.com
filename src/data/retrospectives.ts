import { LocalizedData } from "./types";

export interface Retrospective {
  slug: string;
  problem: string;
  solution: string;
  challenges: string;
  results: string;
  lessons: string;
}

export const retrospectivesData: LocalizedData<Retrospective[]> = {
  ko: [
    {
      slug: "itsmeal",
      problem: "대학 내 매장 서비스를 위해 외부 POS·키오스크를 연동하려 했지만, 잇츠미의 주문·결제와 매장 운영을 함께 다루기에는 자체 제품을 만드는 것이 더 적합하다고 판단했습니다. 잇츠밀은 원래 계획에 없던 신규 제품이었습니다.",
      solution: "Flutter 기반 매장 운영 제품을 설계·개발했습니다. POS·상품관리·KDS·호출기·식권인식기·매출집계·키오스크를 하나의 운영 체계로 연결하고, 잇츠미와 함께 현장에 도입했습니다.",
      challenges: "ANDNVCAT 결제, USB·LAN·Bluetooth 프린터, 네이버 FaceSign 얼굴인식 결제 등 서로 다른 외부 서비스와 장비를 주문·결제 흐름에 연동했습니다. 앱 화면뿐 아니라 실제 매장 장비와 운영 환경까지 개발 범위에 포함됐습니다.",
      results: "2025년 여름 기준 잇츠밀은 100개 이상 매장에 도입됐고 기기 300대 이상이 설치됐습니다. 2026년 2월 퇴사 시점에 잇츠미·잇츠밀 도입 대학은 13곳이었습니다. 외부 투자 없이 사업을 이어온 회사가 흑자 전환하는 시점까지 핵심 제품 개발·운영을 담당했습니다.",
      lessons: "외부 솔루션을 연결할지 직접 구축할지는 초기 개발량뿐 아니라 제품 간 연동과 현장 운영 요구까지 고려해 결정해야 합니다. 매장 제품에서는 주문·결제·장비·운영을 함께 설계하는 것이 중요했습니다.",
    },
    {
      slug: "itsme",
      problem: "화이트블록 입사 당시 고객사와 매출, 운영 중인 서비스가 없었습니다. 대학을 첫 고객으로 도입할 수 있는 실제 제품부터 만들어야 하는 단계였습니다.",
      solution: "입사 직후 2개월간 Flutter 기반 앱을 개발해 첫 버전을 출시했습니다. 이후 Android·iOS 앱을 유지보수하며 EPAY 결제, 멤버십·포인트·쿠폰 등 대학 생활과 연결되는 기능을 개발했습니다.",
      challenges: "첫 출시 이후에도 결제와 대학별 운영 요구에 대응하며 제품을 확장해야 했습니다. 학생이 사용하는 앱과 잇츠밀의 매장 운영 기능을 연결하고, 여러 대학에서 지속적으로 운영되는 제품으로 발전시켰습니다.",
      results: "잇츠미를 출시한 뒤 한국외국어대학교가 첫 고객사가 됐습니다. 2026년 2월 퇴사 시점에는 잇츠미·잇츠밀 통합 기준 13개 대학으로 확장됐으며, 회사의 흑자 전환 시점까지 핵심 제품 개발·운영을 담당했습니다.",
      lessons: "첫 버전을 출시하는 속도와 출시 후 운영을 이어가는 역량이 함께 필요했습니다. 앱의 기능 완성뿐 아니라 고객 도입과 현장 운영까지 연결하는 것이 제품 개발의 핵심이었습니다.",
    },
  ],
  en: [
    {
      slug: "itsmeal",
      problem: "We initially considered integrating external POS and kiosk systems for university stores, but concluded that an in-house product would better connect ItsMe ordering and payment with store operations. ItsMeal was not part of the original product plan.",
      solution: "Designed and built a Flutter-based store-operations product connecting POS, product management, KDS, customer calling, meal-ticket recognition, sales reporting, and kiosks. Deployed it alongside ItsMe.",
      challenges: "Integrated ANDNVCAT payments, USB/LAN/Bluetooth printers, and Naver FaceSign payments into the ordering and payment flow. The scope covered both the app and the hardware used in real store environments.",
      results: "ItsMeal reached 100+ stores and 300+ installed devices in summer 2025. By my departure in February 2026, ItsMe and ItsMeal had reached 13 universities. Owned core product development and operations through the company's transition to profitability without outside investment.",
      lessons: "The choice between integration and in-house development depends on product interoperability and operational needs, as well as initial effort. Store products require ordering, payment, hardware, and operations to be designed together.",
    },
    {
      slug: "itsme",
      problem: "When I joined Whiteblock, the company had no customers, revenue, or live service. We first needed a working product that could support adoption by a university customer.",
      solution: "Built and launched the first Flutter app within two months of joining. Continued maintaining the Android and iOS apps and building EPAY payments, membership, points, and coupons for university use.",
      challenges: "After launch, the product had to accommodate payment and university-specific operational needs. Connected the student app with ItsMeal's store operations and supported long-term use across multiple universities.",
      results: "Hankuk University of Foreign Studies became the first customer after launch. By my departure in February 2026, ItsMe and ItsMeal together had expanded to 13 universities. Owned core product development and operations through the company's transition to profitability.",
      lessons: "Shipping the first version quickly and sustaining operations afterward were equally necessary. Product development extended beyond app features to customer adoption and day-to-day use.",
    },
  ],
};

// 베리어프리는 barrierFreeProjectData에 포함되어 있으므로 별도 관리
export const barrierFreeRetrospective: LocalizedData<Omit<Retrospective, "slug">> = {
  ko: {
    problem: "시각·청각·신체 조건에 따라 기존 키오스크의 화면과 조작 방식만으로 주문·결제를 진행하기 어려운 사용자가 있었습니다. 접근성 기능 구현과 함께 시험평가 및 NIA 검증을 통과해야 했습니다.",
    solution: "TTS 음성 피드백, 수어 안내, 고대비·확대·폰트 조절, 휠체어 사용자를 위한 낮은 자세 모드와 터치 영역 확대 등을 구현했습니다. 초도 미팅부터 시험평가 대응과 검증서 발급까지 전 과정을 리드했습니다.",
    challenges: "접근성 기능을 개별 화면에 추가하는 데 그치지 않고, 탐색·선택·결제 흐름 전반에 적용해야 했습니다. 실제 장비의 디스플레이·센서와 다양한 사용 조건을 고려하며 검증 절차에 대응했습니다.",
    results: "2024년 10월부터 2025년 8월까지 초도 미팅에서 검증서 발급까지 진행했습니다. 시험평가기관 적합 판정 및 NIA 검증시험을 통과했습니다.",
    lessons: "접근성은 주문·결제의 전체 사용자 흐름에서 확인해야 합니다. 기능 구현뿐 아니라 실제 장비에서의 동작과 시험평가까지 개발 과정에 포함하는 것이 중요했습니다.",
  },
  en: {
    problem: "The existing kiosk interface did not meet the needs of all users with visual, hearing, or mobility limitations. The work required accessibility features as well as testing and NIA validation.",
    solution: "Implemented TTS feedback, sign-language guidance, high contrast, zoom and font controls, a low-position mode for wheelchair users, and larger touch areas. Led the process from the initial meeting through testing and certification issuance.",
    challenges: "Accessibility had to cover navigation, selection, and payment rather than isolated screens. Addressed different usage conditions and the behavior of the kiosk display and sensors while preparing for validation.",
    results: "Led the work from October 2024 to August 2025, from the initial meeting to certification issuance. Passed testing-agency conformity assessment and NIA validation.",
    lessons: "Accessibility must be checked across the full ordering and payment journey. Implementation, real-device behavior, and assessment all belong in the development process.",
  },
};

export const retrospectiveTexts: LocalizedData<{
  title: string;
  button: string;
  problem: string;
  solution: string;
  challenges: string;
  results: string;
  lessons: string;
}> = {
  ko: {
    title: "프로젝트 회고",
    button: "회고 보기",
    problem: "문제 상황",
    solution: "해결 과정",
    challenges: "기술적 도전",
    results: "성과/수치",
    lessons: "배운 점",
  },
  en: {
    title: "Project Retrospective",
    button: "View Retrospective",
    problem: "Problem",
    solution: "Solution",
    challenges: "Challenges",
    results: "Results",
    lessons: "Lessons Learned",
  },
};

export function getRetrospective(slug: string, language: "ko" | "en"): Retrospective | null {
  if (slug === "barrier-free-kiosk") {
    return { slug, ...barrierFreeRetrospective[language] };
  }
  return retrospectivesData[language].find((r) => r.slug === slug) || null;
}
