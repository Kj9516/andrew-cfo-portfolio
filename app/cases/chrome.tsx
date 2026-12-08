import Link from "next/link";
import home from "../../content/home.json";
import ui from "../../content/case-ui.json";
import styles from "./cases.module.css";

const telegramUrl = `https://t.me/${encodeURIComponent(home.contact.telegramUsername.replace(/^@/, ""))}`;

export function CaseHeader() {
  return (
    <header className={styles.caseHeader}>
      <Link href="/">← {home.site.name}</Link>
      <a href={telegramUrl} target="_blank" rel="noreferrer">{home.contact.telegramLink} <span aria-hidden="true">↗</span></a>
    </header>
  );
}

export function CaseFooter() {
  return (
    <footer className={styles.caseFooter}>
      <Link href="/">{home.site.name}</Link>
      <span>{ui.detail.footerCopyright.replace("{year}", String(new Date().getFullYear()))}</span>
      <a href={telegramUrl} target="_blank" rel="noreferrer">@{home.contact.telegramUsername.replace(/^@/, "")}</a>
    </footer>
  );
}
