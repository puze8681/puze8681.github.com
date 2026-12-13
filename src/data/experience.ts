import { Experience, LocalizedData } from "./types";

export const experiencesData: LocalizedData<Experience[]> = {
  ko: [
    {
      company: "Pinta AI",
      role: "Forward Deployed Engineer (AI Security)",
      period: "2026.10.12 - 현재",
      projects: [
        {
          name: "고객 PoC용 Python SDK 개발·배포",
          detailSlug: "pinta-agent-sdk",
          period: "2026.10.12 - 현재",
          description:
            "고객 에이전트의 실행 기록과 정책 판정 결과를 Pinta에서 확인할 수 있도록 SDK를 개발했습니다.",
          tasks: [
            "고객의 Python AgentRunner 샘플에 맞춰 모델·도구 호출 기록, 민감정보 마스킹, 실행 전 정책 판정·차단 구현",
            "백엔드와 운영 콘솔 3개 화면에 기록을 연동해 Pinta 운영 환경에 배포. 고객에게 SDK와 설치 가이드 전달",
            "합성 데이터로 고객 제보를 재현하고 SDK 3개 버전을 비교. 마스킹 개선판에서 설치 후 테스트 92건 통과",
          ],
        },
        {
          name: "기업 미팅과 PoC·협력 제안",
          period: "2026.10.12 - 현재",
          description: "사업협력 프로그램에 직접 지원하고 기업 미팅을 진행했습니다. 미팅에서 확인한 요구를 연동 범위와 검증 항목으로 정리했습니다.",
          tasks: [
            "사업협력 오피스아워에 선정돼 금융사와 미팅하고, 협력제안서와 실무팀용 기술 소개서를 전달",
            "COMEUP에서 참가 기업을 조사하고 미팅 매칭을 신청. 행사 후 5개 기업에 데모, 담당팀 연결 등 맞춤 후속 제안 전달",
            "제조업 고객의 현장 요구를 확인해 4주 PoC 제안. 2026년 12월 12일 기준 제안 검토와 후속 미팅 조율 단계",
          ],
        },
        {
          name: "CRM 개편과 거래 이력 정리",
          period: "2026.10.12 - 현재",
          description: "합류 전 구축한 CRM을 개편해 고객 접점과 후속 업무를 거래별로 확인할 수 있게 했습니다.",
          tasks: [
            "메일·미팅 기록을 거래 단계·후속 업무에 연결하고 기업 44곳의 이력을 대조해 영업 기회 10건을 신규 등록. 기존 2건을 포함해 총 12건을 정리하고 기업 32곳을 추가 검토 대상으로 분류(2026년 11월 1일 기준)",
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
          name: "Python SDK for a Customer PoC",
          detailSlug: "pinta-agent-sdk",
          period: "2026.10.12 - Present",
          description:
            "Built an SDK that brings agent execution logs and policy decisions into Pinta.",
          tasks: [
            "Implemented model/tool-call recording, sensitive-data masking, and pre-execution policy evaluation and blocking for the customer's Python AgentRunner sample",
            "Integrated records into the backend and three console views, deployed to Pinta's production environment, and delivered the SDK and installation guide to the customer",
            "Reproduced customer reports with synthetic inputs, compared three SDK versions, merged masking fixes, and passed 92 tests against the installed package",
          ],
        },
        {
          name: "Enterprise Meetings and Technical Proposals",
          period: "2026.10.12 - Present",
          description: "Applied to business matchmaking programs, met with companies, and translated their requirements into integration scopes and validation criteria.",
          tasks: [
            "Selected for a business collaboration office-hours program. Met with a financial services firm and sent a partnership proposal and a technical brief for its implementation team",
            "Researched COMEUP participants and requested meetings. Sent tailored follow-ups to five companies, proposing demos or introductions to relevant teams",
            "Proposed a four-week proof of concept after a manufacturing-site meeting. As of Dec 12, 2026, proposals were under review and follow-up meetings were being arranged",
          ],
        },
        {
          name: "CRM and Account History",
          period: "2026.10.12 - Present",
          description: "Extended the CRM I built before joining so the team could see customer touchpoints and follow-up tasks by deal.",
          tasks: [
            "Linked emails and meetings to deal stages and follow-up tasks. By Nov 1, 2026, reviewed 44 company records and added 10 new opportunities (12 in total); flagged 32 companies for further review",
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
