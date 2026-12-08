import type { Metadata } from "next";
import Link from "next/link";
import { getCaseListings } from "./data";
import ui from "../../content/case-ui.json";
import { CaseFooter, CaseHeader } from "./chrome";
import styles from "./cases.module.css";

export const metadata: Metadata = {
  title: "Кейсы — Андрей Сусленков",
  description: "Примеры задач и решений в управленческом учёте и финансах.",
  alternates: { canonical: "/cases" },
};

export default function CasesPage() {
  const items = getCaseListings();

  return (
    <main className={styles.page}>
      <CaseHeader />
      <section className={styles.catalog}>
        <div className={styles.catalogHead}>
          <span className={styles.eyebrow}>{ui.catalog.title}</span>
          <h1>{ui.catalog.heading}</h1>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr><th>{ui.catalog.columns.niche}</th><th>{ui.catalog.columns.turnover}</th><th>{ui.catalog.columns.result}</th><th>{ui.catalog.columns.summary}</th></tr>
            </thead>
            <tbody>
              {items.map(({ slug, listing }) => (
                <tr key={slug}>
                  <th scope="row">
                    <Link href={`/cases/${slug}`}>{listing.name}</Link>
                    {listing.note ? <small>{listing.note}</small> : null}
                  </th>
                  <td className={styles.numeric}>{listing.turnover}</td>
                  <td className={styles.result}>{listing.result}</td>
                  <td><p>{listing.summary}</p><Link className={styles.rowLink} href={`/cases/${slug}`}>{ui.catalog.viewCase} <span aria-hidden="true">↗</span></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.disclaimer}>{ui.catalog.disclaimer}</p>
      </section>
      <CaseFooter />
    </main>
  );
}
