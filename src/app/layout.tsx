import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "호랑마켓 공동구매 | 올림픽파크포레온점",
  description:
    "우리 동네 공동구매, 호랑마켓. 오늘의 공구부터 빠른 픽업까지 한눈에.",
  other: {
    "format-detection": "telephone=no"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FFFFFF"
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
