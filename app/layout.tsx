import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

const description =
  "Crown Council 皇家樞密院：把複雜問題交給多位 AI 議會成員分析、辯論，再取得一份清楚可行的皇家議政紀錄。";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Crown Council 皇家樞密院 — A court of minds",
    description,
    applicationName: "Crown Council",
    keywords: ["AI council", "decision making", "multi-model AI", "privy council"],
    authors: [{ name: "Crown Council contributors" }],
    icons: {
      icon: "/avatars/chronicler.png",
      shortcut: "/avatars/chronicler.png",
    },
    openGraph: {
      type: "website",
      title: "Crown Council 皇家樞密院 — A court of minds",
      description,
      images: [{ url: "/og.png", width: 1672, height: 941, alt: "Crown Council gathered in a royal chamber" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Crown Council 皇家樞密院 — A court of minds",
      description,
      images: ["/og.png"],
    },
  };
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090912",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
