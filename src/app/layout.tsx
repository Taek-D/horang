import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://horang.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "호랑마켓 공동구매 | 올림픽파크포레온점",
    template: "%s | 호랑마켓"
  },
  description:
    "내 가게 이름으로 운영하는 공동구매 페이지. 1주일 세팅 · 수수료 0% · 사장님 브랜드 그대로.",
  keywords: [
    "공동구매",
    "공구 페이지",
    "소상공인 공구",
    "매장 공구 솔루션",
    "호랑마켓",
    "동네 공구"
  ],
  applicationName: "호랑마켓",
  authors: [{ name: "호랑마켓" }],
  creator: "호랑마켓",
  publisher: "호랑마켓",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "호랑마켓",
    title: "호랑마켓 — 내 가게 이름으로 운영하는 공동구매 페이지",
    description:
      "1주일에 세팅, 수수료 0%, 사장님 브랜드 그대로. 스타터 ₩490,000부터.",
    url: siteUrl,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "호랑마켓 — 내 가게 공동구매 페이지, 1주일에 세팅"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "호랑마켓 — 내 가게 이름으로 운영하는 공동구매 페이지",
    description:
      "1주일에 세팅, 수수료 0%, 사장님 브랜드 그대로. 스타터 ₩490,000부터.",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" }
  },
  alternates: {
    canonical: siteUrl
  },
  other: {
    "format-detection": "telephone=no"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#3AA55D"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
