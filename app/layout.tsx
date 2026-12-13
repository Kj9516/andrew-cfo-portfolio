import type { Metadata } from "next";
import { site } from "../content/home.json";
import "./globals.css";
import "./mint/mint-page-motion.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://andrew-cfo.ru"),
  title: site.pageTitle,
  description: site.pageDescription,
  alternates: { canonical: "/" },
  icons: { icon: { url: "/mint/ac.svg", type: "image/svg+xml" } },
  openGraph: {
    title: site.pageTitle,
    description: site.pageDescription,
    url: "/",
    siteName: site.name,
    locale: "ru_RU",
    type: "website",
  },
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
