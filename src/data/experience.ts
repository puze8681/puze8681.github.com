import { Experience, LocalizedData } from "./types";

export const experiencesData: LocalizedData<Experience[]> = {
  ko: [
    {
      company: "Pinta AI",
      role: "Forward Deployed Engineer (AI Security)",
      period: "2026.10.12 - 현재",
      projects: [
        {
          name: "잠재 고객 발굴과 기업 미팅",
          period: "2026.10.12 - 현재",
          description:
            "COMEUP과 사업협력 오피스아워에 직접 지원해 잠재 고객과 미팅을 잡았습니다.",
          tasks: [
            "COMEUP 참가 기업을 조사하고 미팅 매칭에 지원해 5개 기업과 미팅",
            "사업협력 오피스아워에 지원해 선정된 뒤 금융사와 미팅",
            "샌프란시스코 AI 에이전트·보안 행사에서 잠재 협력사와 업계 관계자에게 먼저 말을 걸었고, 현장에서 만난 관계자에게 다른 밋업 초대를 받음",
          ],
        },
        {
          name: "대구·평택 현장 방문과 도입 요구 파악",
          period: "2026.10.12 - 현재",
          description: "대구·평택으로 현장 출장을 다니며 고객이 제품을 적용하려는 환경과 요구사항을 확인했습니다.",
          tasks: [
            "제조 현장에서 확인한 요구를 바탕으로 제품 연동 범위와 기술 검증 항목을 정리",
          ],
        },
        {
          name: "고객 PoC 검증 환경 구축·전달",
          detailSlug: "pinta-agent-sdk",
          period: "2026.10.12 - 현재",
          description: "별도 고객 PoC에서 고객 기술팀이 자사 AI 에이전트의 허용·차단 동작을 직접 확인할 수 있는 검증 환경을 구축했습니다.",
          tasks: [
            "고객의 에이전트 샘플에 보안 정책을 적용하고 검증에 필요한 연동을 Pinta 운영 환경에 배포",
            "고객 기술팀에 설치 가이드와 검증 환경 접속 정보를 전달",
          ],
        },
      ],
    },
    {
      company: "하이퍼노바",
      role: "Product Engineer",
      period: "2026.07 - 2026.09",
      projects: [
        {
          name: "헤이링(Heyring) AI",
          period: "2026.07 - 2026.09",
          description:
            "예약된 시간에 AI 튜터와 통화하고 맞춤형 피드백을 받는 AI 전화 기반 언어 학습 서비스",
          tasks: [
            "입사 직후 모바일 CI/CD를 구축·개선해 빌드 시간을 21분대에서 6분대로 단축",
            "영어 전용 학습 경험을 일본어까지 확장하고, 단어·표현을 드래그해 저장·학습하는 기능 개발",
            "예약 통화 처리의 병목을 분석하고 스케줄러·디스패처·큐·통화 실행 워커로 역할을 분리한 인프라 개선 설계",
            "Flutter 앱의 기능 출시와 배포 개선을 맡고, 예약 통화 처리 구조를 설계",
          ],
        },
      ],
    },
    {
      company: "화이트블록",
      role: "서비스 개발팀 / Developer",
      period: "2021.12 - 2026.02",
      projects: [
        {
          name: "잇츠미 - It'sMe 대학 생활 통합 서비스 2.0",
          period: "2021.12 - 2026.02",
          description:
            "서비스와 고객사가 없던 단계에서 시작해 첫 대학 고객 도입으로 이어진 대학 생활 통합 서비스",
          tasks: [
            "입사 직후 2개월간 Flutter 기반 앱을 개발해 첫 버전을 출시",
            "첫 출시 후 한국외국어대학교가 첫 고객사가 됨",
            "잇츠미·잇츠밀 도입 대학 13곳(2026년 2월 퇴사 시점). 잇츠미 전체 사용자 9만 명 이상, 월간 활성 사용자 5만 명 이상(2025년 여름 집계)",
            "EPAY 결제를 포함한 멤버십·포인트·쿠폰·결제 기능 개발",
            "외부 투자 없이 사업을 이어온 회사가 흑자 전환하는 과정에서 핵심 제품 개발·운영을 담당",
          ],
        },
        {
          name: "잇츠밀 - It's Meal",
          period: "2022.02 - 2026.02",
          description:
            "외부 POS·키오스크 연동 과제에서 출발해 자체 제품으로 구축한 매장 운영 통합 솔루션",
          tasks: [
            "외부 솔루션 연동보다 자체 구축이 적합하다고 판단해 신규 제품으로 설계·개발",
            "2025년 여름 기준 100개 이상 매장에 도입, 기기 300대 이상 설치. 2026년 2월 퇴사 시점에는 잇츠미·잇츠밀 도입 대학 13곳",
            "POS·상품관리·KDS·호출기·식권인식기·매출집계·키오스크를 하나의 운영 체계로 구축",
            "ANDNVCAT 결제와 USB·LAN·Bluetooth 프린터, 네이버 FaceSign 얼굴인식 결제 연동",
          ],
        },
        {
          name: "베리어프리 키오스크",
          period: "2024.10 - 2025.08",
          description:
            "NIA(한국지능정보사회진흥원) 검증 통과 베리어프리 키오스크",
          tasks: [
            "초도미팅부터 검증서 발급까지 전 과정 리드",
            "시각·청각·신체 접근성 기능 구현 (TTS, 수어 안내, 휠체어 사용자 대응 낮은 자세 모드 등)",
            "시험평가기관 적합 판정 및 NIA 검증시험 통과",
          ],
        },
        {
          name: "윤잇 - yunit",
          period: "2025.08 - 2025.11",
          description: "프리미엄 샐러드 브랜드 윤잇의 공식 어플리케이션",
          tasks: [
            "프리미엄 샐러드 브랜드 윤잇의 공식 어플리케이션 개발을 담당하여 출시",
          ],
        },
      ],
    },
    {
      company: "로플랫",
      role: "Software Engineer",
      period: "2021.02 - 2021.12",
      projects: [
        {
          name: "캐시플레이스 유지보수",
          period: "2021.02 - 2021.12",
          description: "리워드형 라이프스타일 앱",
          tasks: [
            "Android 앱과 Flask 서버 유지보수",
            "매장 상세 정보 화면에 동적 지도 UI 적용",
            "룰렛 이벤트용 웹뷰 도입",
            "쿠폰 기능 도입 및 이벤트 진행",
          ],
        },
        {
          name: "React-Native 로플랫 SDK 샘플 앱",
          period: "2021.08",
          description: "고객사를 위한 SDK 탑재 샘플 앱",
          tasks: [
            "Native로 제작된 SDK를 탑재한 React-Native 샘플 앱의 Android 개발 담당",
          ],
        },
      ],
    },
    {
      company: "주식회사옷깃",
      role: "Android 개발자",
      period: "2019.12 - 2020.08",
      projects: [
        {
          name: "OKIT - 라이프로깅 서비스",
          period: "2019.12 - 2020.08",
          description:
            "팀 프로젝트 (Android 1인, Backend 2인, PM 및 디자인 1인)",
          tasks: [
            "Kotlin을 사용하여 Android 앱 개발 (1인 개발)",
            "Google, Facebook 회원가입, 구글맵, 푸시알림, 채팅, 방문 장소 기록 등 개발",
            "Firebase Storage, Loplat SDK 사용",
          ],
        },
      ],
    },
    {
      company: "에브리웨어",
      role: "Android 개발자",
      period: "2019.08 - 2019.10",
      projects: [
        {
          name: "EVERYWEAR - 가상 피팅 서비스",
          period: "2019.08 - 2019.10",
          description: "딥러닝을 통한 가상 피팅 서비스",
          tasks: [
            "Kotlin을 사용하여 Android 앱 개발 (1인 개발)",
            "옷 목록, 가상 피팅룸, 코디 목록, 커스텀 카메라, 푸시알림 개발",
          ],
        },
      ],
    },
  ],
  en: [
    {
      company: "Pinta AI",
      role: "Forward Deployed Engineer (AI Security)",
      period: "2026.10.12 - Present",
      projects: [
        {
          name: "Prospecting and Customer Meetings",
          period: "2026.10.12 - Present",
          description:
            "I secured meetings with prospective customers by applying directly to COMEUP matchmaking and a business collaboration office-hours program.",
          tasks: [
            "Researched COMEUP participants, requested meetings through the matchmaking program, and met with five companies",
            "Applied to the business collaboration program, was selected, and met with a financial services firm",
            "Approached potential partners and industry contacts at AI agent and security events in San Francisco and received an invitation to another meetup from someone I met there",
          ],
        },
        {
          name: "Site Visits in Daegu and Pyeongtaek",
          period: "2026.10.12 - Present",
          description: "I traveled to Daegu and Pyeongtaek to understand where customers wanted to use the product and what they needed from it.",
          tasks: [
            "Documented what needed to be integrated and tested based on requirements gathered at a manufacturing site",
          ],
        },
        {
          name: "Security Test Environment for a Customer PoC",
          detailSlug: "pinta-agent-sdk",
          period: "2026.10.12 - Present",
          description: "For a separate customer proof of concept (PoC), I built a test environment so the customer’s engineers could check which actions security policies allowed or blocked on their sample AI agent.",
          tasks: [
            "Applied security policies to the customer’s sample agent and deployed the test integration to Pinta’s production environment",
            "Handed off setup instructions and access details for the test environment to the customer’s engineering team",
          ],
        },
      ],
    },
    {
      company: "Hypernova",
      role: "Product Engineer",
      period: "2026.07 - 2026.09",
      projects: [
        {
          name: "Heyring AI",
          period: "2026.07 - 2026.09",
          description:
            "AI phone-based language-learning service with scheduled tutor calls and personalized feedback",
          tasks: [
            "Introduced and optimized mobile CI/CD immediately after joining, reducing build time from about 21 minutes to about 6 minutes",
            "Expanded the English-only experience to Japanese and built drag-to-save learning for words and expressions",
            "Designed a scheduled-call architecture separating the scheduler, dispatcher, queue, and call-execution workers to remove bottlenecks",
            "Shipped Flutter learning features, improved mobile delivery, and designed the scheduled-call architecture",
          ],
        },
      ],
    },
    {
      company: "Whiteblock",
      role: "Service Dev Team / Developer",
      period: "2021.12 - 2026.02",
      projects: [
        {
          name: "ItsMe - Campus Life Platform 2.0",
          period: "2021.12 - 2026.02",
          description:
            "A zero-to-one campus-life platform that grew from no service or customers to its first university customer",
          tasks: [
            "Built and launched the first Flutter app within two months of joining",
            "Hankuk University of Foreign Studies became the first customer after launch",
            "ItsMe and ItsMeal reached 13 universities by Feb 2026. ItsMe had 90,000+ total users and 50,000+ monthly active users in summer 2025",
            "Built membership, points, coupons, and EPAY-integrated payments",
            "Owned core product development and operations through the company's bootstrapped path to profitability",
          ],
        },
        {
          name: "ItsMeal - It's Meal",
          period: "2022.02 - 2026.02",
          description:
            "An integrated store-operations product created from an external POS and kiosk integration task",
          tasks: [
            "Chose to build in-house instead of depending on external integrations and designed the new product",
            "Reached 100+ stores and 300+ installed devices in summer 2025. ItsMe and ItsMeal reached 13 universities by Feb 2026",
            "Unified POS, catalog management, KDS, pagers, meal-ticket readers, sales reporting, and kiosks",
            "Integrated ANDNVCAT payments, USB/LAN/Bluetooth printers, and Naver FaceSign payments",
          ],
        },
        {
          name: "Barrier-Free Kiosk",
          period: "2024.10 - 2025.08",
          description:
            "NIA (National Information Society Agency) certified barrier-free kiosk",
          tasks: [
            "Led entire process from initial meeting to certification",
            "Implemented accessibility features including TTS, sign-language guidance, and a low-position mode for wheelchair users",
            "Passed testing agency evaluation and NIA certification",
          ],
        },
        {
          name: "Yooneat - yunit",
          period: "2025.08 - 2025.11",
          description: "Official app for premium salad brand Yooneat",
          tasks: [
            "Developed and launched the official app for premium salad brand Yooneat",
          ],
        },
      ],
    },
    {
      company: "Loplat",
      role: "Software Engineer",
      period: "2021.02 - 2021.12",
      projects: [
        {
          name: "CashPlace Maintenance",
          period: "2021.02 - 2021.12",
          description: "Reward-based lifestyle app",
          tasks: [
            "Maintained Android app and Flask server",
            "Implemented dynamic map UI for store details",
            "Introduced webview for roulette events",
            "Implemented coupon features and events",
          ],
        },
        {
          name: "React-Native Loplat SDK Sample App",
          period: "2021.08",
          description: "SDK sample app for clients",
          tasks: [
            "Developed Android part of React-Native sample app with native SDK",
          ],
        },
      ],
    },
    {
      company: "Otgit Inc.",
      role: "Android Developer",
      period: "2019.12 - 2020.08",
      projects: [
        {
          name: "OKIT - Life Logging Service",
          period: "2019.12 - 2020.08",
          description: "Team project (Android 1, Backend 2, PM/Design 1)",
          tasks: [
            "Developed Android app using Kotlin (solo dev)",
            "Built Google/Facebook login, maps, push notifications, chat, location logging",
            "Used Firebase Storage, Loplat SDK",
          ],
        },
      ],
    },
    {
      company: "Everywear",
      role: "Android Developer",
      period: "2019.08 - 2019.10",
      projects: [
        {
          name: "EVERYWEAR - Virtual Fitting Service",
          period: "2019.08 - 2019.10",
          description: "Deep learning-based virtual fitting service",
          tasks: [
            "Developed Android app using Kotlin (solo dev)",
            "Built clothes list, virtual fitting room, outfit list, custom camera, push notifications",
          ],
        },
      ],
    },
  ],
};

export const experienceSectionTexts: LocalizedData<{
  label: string;
  title: string;
  description: string;
}> = {
  ko: {
    label: "Experience",
    title: "경력",
    description: "7년간 다양한 프로젝트를 수행하며 쌓아온 개발 경험",
  },
  en: {
    label: "Experience",
    title: "Experience",
    description:
      "Development experience built across diverse projects over 7 years",
  },
};
