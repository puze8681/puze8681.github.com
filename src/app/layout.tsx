import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { siteUrl } from "@/lib/siteMetadata";

export const metadata: Metadata = {
  title: "박태준 | Forward Deployed Engineer · Product Engineer",
  description:
    "모바일부터 웹·백엔드·인프라까지 개발해 온 7년 차 엔지니어. Pinta AI의 Forward Deployed Engineer로 고객사의 기술 도입 전반을 담당합니다.",
  keywords: [
    "박태준",
    "개발자",
    "포트폴리오",
    "Flutter",
    "Kotlin",
    "Swift",
    "React",
    "모바일 개발",
    "풀스택 개발자",
    "Product Engineer",
    "Forward Deployed Engineer",
    "FDE",
    "AI 보안",
    "AI",
    "RAG",
    "AX",
    "iOS",
    "Android",
    "앱 개발",
  ],
  authors: [{ name: "박태준", url: siteUrl }],
  creator: "박태준",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "박태준 포트폴리오",
    title: "박태준 | Forward Deployed Engineer · Product Engineer",
    description:
      "모바일부터 웹·백엔드·인프라까지 개발해 온 엔지니어. 현재 Pinta AI에서 FDE로 고객사의 기술 도입 전반을 담당합니다.",
    images: [
      {
        url: "/images/profile/profile1.webp",
        width: 800,
        height: 800,
        alt: "박태준 프로필",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "박태준 | Forward Deployed Engineer · Product Engineer",
    description:
      "Pinta AI의 Forward Deployed Engineer이자 7년 차 Product Engineer.",
    images: ["/images/profile/profile1.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          rel="stylesheet"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full font-sans bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
