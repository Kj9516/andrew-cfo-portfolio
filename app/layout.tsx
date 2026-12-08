import type { Metadata } from "next";
import content from "../content/home.json";
import "./globals.css";
import "./portfolio-fonts.css";

const { site } = content;

export const metadata: Metadata = {
  metadataBase: new URL("https://andrew-cfo.ru"),
  title: site.pageTitle,
  description: site.pageDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.pageTitle,
    description: site.pageDescription,
    url: "/",
    siteName: site.name,
    locale: "ru_RU",
    type: "website",
  },
  robots: process.env.VERCEL_ENV === "preview"
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
