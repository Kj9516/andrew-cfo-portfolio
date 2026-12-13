import type { Metadata } from "next";
import { Arrow } from "./mint/Arrow";
export { Arrow };
import Link from "next/link";
import { site, contact } from "../content/home.json";
import { Menu, PaperMotion } from "./mint/Navigation";

type Copy = { title: string; description: string };
export type Call = { title: string; text: string; link: string; materialsLink?: string };
export type Point = { title: string; text: string };
type Children = { children: React.ReactNode };

export function pageMetadata(
  path: string,
  seo: Copy,
  type: "article" | "website" = "website",
): Metadata {
  return {
    ...seo,
    alternates: { canonical: path },
    openGraph: { ...seo, url: path, siteName: site.name, locale: "ru_RU", type },
  };
}

const links: [string, string][] = [
  ["/cases", site.nav.cases],
  ["/#aqliro", site.nav.system],
  ["/#process", site.nav.work],
  ["/pricing", site.nav.pricing],
  ["/#about", site.nav.about],
  ["/materials", site.nav.materials],
  ["/#contacts", site.nav.contact],
];
export const telegram = "https://t.me/" + contact.telegramUsername;
const emailHref = "mailto:" + contact.email;

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="brand" href="/">
      <svg viewBox="0 0 66 60" width="60" height="55" fill="currentColor" aria-hidden="true">
        <path d="M3 54V28C3 16 12 7 24 7h9v11h-9c-6 0-10 5-10 10v26zm16 0V30c0-5 3-8 8-8h6v32zm44-47v11h-5c-7 0-12 5-12 12s5 13 12 13h5v11h-6C44 54 35 44 35 30S45 7 58 7z" />
        <path d="M51 30a7 7 0 1 0 14 0 7 7 0 1 0-14 0" />
      </svg>
      <span>
        {site.name}
        {!compact && <small>{site.jobTitle}</small>}
      </span>
    </Link>
  );
}

export function Header({ path = "/" }: { path?: string }) {
  return (
    <Menu openLabel={site.menu} closeLabel={site.close} brand={<Brand compact={path === "/"} />}>
      <nav id="navigation" aria-label={site.navigationLabel}>
        {links.map(([url, label]) => (
          <Link
            key={url}
            href={path === "/" && url.startsWith("/#") ? url.slice(1) : url}
            aria-current={url === path ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </Menu>
  );
}

function Footer() {
  return (
    <footer className="end">
      <div className="wrap">
        <div className="endnav">
          <Brand />
          <nav aria-label={site.footerLabel}>
            {links.map(([url, label]) => (
              <Link key={url} href={url}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="fine">
          <a href={emailHref}>{contact.email}</a>
          <Link href="/apps/ai/finance-ai">{site.app}</Link>
          <Link href="/apps/ai/finance-ai/privacy">{site.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}

export function Page({ path, children }: Children & { path: string }) {
  const home = path === "/";
  return (
    <div className={"page-" + (home ? "index" : path.slice(1).replaceAll("/", "-"))}>
      <a className="skip" href="#main-content">
        {site.skipLabel}
      </a>
      {!home && <Header path={path} />}
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <PaperMotion key={path} />
    </div>
  );
}

export function Go({ href, children }: Children & { href: string }) {
  return (
    <Link className="go" href={href}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function Hot({ href = telegram, children }: Children & { href?: string }) {
  return (
    <a className="hot" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Arrow />
    </a>
  );
}

export function Consult({ call, home = false }: { call: Call; home?: boolean }) {
  const [before, after] = call.materialsLink ? call.text.split(call.materialsLink) : [call.text];
  return (
    <section
      className="consult wrap space"
      id={home ? "brief" : "contacts"}
      data-r3={home ? "cta" : undefined}
    >
      <h2>{call.title}</h2>
      <div>
        <p>
          {before}
          {after !== undefined && (
            <>
              <Link href="/materials">{call.materialsLink}</Link>
              {after}
            </>
          )}
        </p>
        <Hot>{call.link}</Hot>
        {!home && (
          <p className="quiet">
            В Telegram:{" "}
            <a href={telegram} target="_blank" rel="noopener noreferrer">
              @{contact.telegramUsername}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

export function Points({ items, ordered = true }: { items: Point[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className="points">
      {items.map((p) => (
        <li key={p.title}>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </List>
  );
}

export function Questions({
  faq,
}: {
  faq: { heading: string; items: { question: string; answer: string }[] };
}) {
  return (
    <>
      <h2>{faq.heading}</h2>
      {faq.items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </>
  );
}
