import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://graycityulsan.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "그레이시티 울산두피문신 직영점 | SMP 삭발디자인·옴므·팜므",
  description:
    "울산두피문신 그레이시티 울산직영점. 삭발디자인·옴므·팜므 SMP 시술 전문. 청주직영점 대표원장 출신 이안(IAN) 원장이 1:1 맞춤 디자인으로 직접 시술합니다. 예약제 상담.",
  keywords: [
    "울산두피문신",
    "울산 SMP",
    "울산 삭발디자인",
    "울산 탈모 두피문신",
    "울산 헤어라인 문신",
    "울산 정수리 두피문신",
    "울산 여성 두피문신",
    "경주 두피문신",
    "양산 두피문신",
    "그레이시티 울산",
    "그레이시티 울산직영점",
  ],
  authors: [{ name: "그레이시티 울산직영점" }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "그레이시티 울산두피문신 직영점",
    title: "그레이시티 울산두피문신 직영점 | SMP 삭발디자인·옴므·팜므",
    description:
      "울산두피문신 그레이시티 울산직영점. 삭발디자인·옴므·팜므 SMP 시술 전문. 이안(IAN) 원장 1:1 맞춤 디자인 직접 시술. 예약제 상담.",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "울산두피문신 그레이시티 울산직영점 대표 시술",
      },
    ],
  },
  robots: { index: true, follow: true },
  // 네이버 서치어드바이저 / 구글 서치콘솔 인증 태그 자리 (발급 후 교체)
  verification: {
    google: "GOOGLE_SITE_VERIFICATION_CODE",
    other: { "naver-site-verification": "NAVER_SITE_VERIFICATION_CODE" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "그레이시티 울산직영점",
  description:
    "울산두피문신(SMP) 전문 직영점. 삭발디자인·옴므·팜므 시술.",
  url: SITE_URL,
  telephone: "+82-10-9417-3028",
  image: `${SITE_URL}/images/og-image.svg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "삼산로277번길 6-18, 5층",
    addressLocality: "울산 남구",
    addressRegion: "울산",
    addressCountry: "KR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/graycity_ulsan_ian",
    "https://blog.naver.com/ian_91",
    "https://www.youtube.com/@그레이시티울산이안",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
