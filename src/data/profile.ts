import { Profile } from "./types";

export const recruitingProfile = {
  ko: {
    headline: "모바일 중심 Product Engineer · 개발 경력 7년",
    focus: "Flutter로 iOS·Android 앱을 개발하고, 첫 출시부터 배포와 운영까지 맡아 왔습니다.",
    currentRole: "현재 Pinta AI에서 Forward Deployed Engineer로 고객사의 AI 보안 제품 기술 도입을 담당합니다.",
    skills: "Flutter · Dart · Kotlin · Swift · Python",
    highlights: [
      ["화이트블록", "잇츠미 첫 버전 2개월 만에 출시 · 2026년 2월 기준 두 제품 13개 대학 도입"],
      ["하이퍼노바", "헤이링 AI 모바일 빌드 시간 21분대 → 6분대"],
    ],
  },
  en: {
    headline: "Mobile-focused Product Engineer · 7 years of experience",
    focus: "I build Flutter apps for iOS and Android and take them from first release through ongoing operations.",
    currentRole: "I currently work at Pinta AI as a Forward Deployed Engineer, leading technical implementation for customers adopting Pinta’s AI security products.",
    skills: "Flutter · Dart · Kotlin · Swift · Python",
    highlights: [
      ["Whiteblock", "Launched ItsMe in two months. ItsMe and ItsMeal reached 13 universities by February 2026."],
      ["Hypernova", "Cut Heyring AI mobile build time from about 21 to about 6 minutes."],
    ],
  },
} as const;

export const profile: Profile = {
  name: {
    ko: "박태준",
    en: "Taejun Park",
  },
  title: {
    ko: "Forward Deployed Engineer · Product Engineer",
    en: "Forward Deployed Engineer · Product Engineer",
  },
  email: "puze8681@gmail.com",
  phone: "010-9790-8310",
  github: "https://github.com/puze8681",
  linkedin: "https://linkedin.com/in/puze8681",
  portfolio: "https://puze8681.github.io",
  summary: {
    ko: `개발 경력 7년. ${recruitingProfile.ko.focus} ${recruitingProfile.ko.currentRole}`,
    en: `Mobile-focused Product Engineer with seven years of experience. ${recruitingProfile.en.focus} ${recruitingProfile.en.currentRole}`,
  },
};

export const socialLinks = [
  { icon: "Github", href: "https://github.com/puze8681", label: "GitHub" },
];
