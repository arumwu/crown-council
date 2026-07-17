import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

const description =
  "Bring a decision before a European royal council, continue the conversation across six acts, then leave with a royal chronicle and a local fresco.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Crown Council｜皇家樞密院 — A royal chronicle in six acts",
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
      title: "Crown Council｜皇家樞密院 — A royal chronicle in six acts",
      description,
      images: [{ url: "/og.png", width: 1672, height: 941, alt: "Crown Council gathered in a royal chamber" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Crown Council｜皇家樞密院 — A royal chronicle in six acts",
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
