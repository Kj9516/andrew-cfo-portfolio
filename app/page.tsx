import Image from "next/image";
import Link from "next/link";
import content from "../content/home.json";
import { getCaseListings } from "./cases/data";
import s from "./portfolio-home/home.module.css";

const { site, hero, numbers, cases, work, system, about, faq, contact } = content;
const nav = [
  { id: "cases", label: site.nav.cases },
  { id: "work", label: site.nav.work },
  { id: "system", label: site.nav.system },
  { id: "about", label: site.nav.about },
  { id: "contact", label: site.nav.contact },
];
const columns = [cases.columns.name, cases.columns.turnover, cases.columns.result, cases.columns.summary];

function AqliroDemo() {
  const demo = system.demo;
  return (
    <figure className={s.demo}>
      <div className={s.demoSurface}>
        <div className={s.demoHeader}>
          <strong><span aria-hidden="true" className={s.demoMark}>{demo.mark}</span>{demo.company}</strong>
          <span>{demo.page}</span>
        </div>
        <dl className={s.demoMetrics}>
          {demo.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <table className={s.demoTable} aria-label={demo.caption}>
          <thead><tr>{demo.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
          <tbody>
            {demo.payments.map(({ label, value, income }) => (
              <tr key={label}><td>{label}</td><td className={income ? s.income : undefined}>{value}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>{demo.caption}</figcaption>
    </figure>
  );
}

export default function Home() {
  const caseListings = getCaseListings();
  const telegram = "https://t.me/" + encodeURIComponent(contact.telegramUsername.replace(/^@/, ""));
  return (
    <div className={s.home}>
      <a className={s.skip} href="#main-content">{site.skipLabel}</a>
      <header className={s.header}>
        <div className={s.headerInner}>
          <span className={s.brand}>{site.name}</span>
          <nav aria-label={site.navigationLabel} className={s.nav}>
            {nav.map(({ id, label }) => (
              <a className={id === "contact" ? s.navCta : undefined} key={id} href={"#" + id}>{label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content">
        <section className={s.hero} aria-labelledby="portfolio-heading">
          <div className={s.heroContent}>
            <div className={s.heroCopy}>
              <span className={s.eyebrow}>{hero.eyebrow}</span>
              <h1 id="portfolio-heading">{hero.heading}</h1>
              <p>{hero.description}</p>
            </div>
            <div className={s.heroActions}>
              <div className={s.callRow}>
                <a className={s.button} href="#contact">{hero.callLink}</a>
                <span>{hero.callNote}</span>
              </div>
              <div className={s.heroSystem}>
                <span className={s.dot} aria-hidden="true" />
                <strong>{hero.systemNote}</strong>
                <a href="#system">{hero.systemLink}</a>
              </div>
            </div>
          </div>
          <figure className={s.portrait}>
            <Image src="/portfolio/andrey-suslenkov.jpg" alt={hero.photoAlt} width={1000} height={1000} priority />
            <figcaption><span>{site.name}</span><span>{hero.photoCaption}</span></figcaption>
          </figure>
        </section>
        <section className={s.dark}>
          <dl className={s.numbers}>
            {numbers.map(({ value, label }) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}
          </dl>
        </section>
        <section id="cases" className={s.cases} aria-labelledby="cases-heading">
          <div className={s.sectionHeading}>
            <span className={s.eyebrow}>{cases.eyebrow}</span>
            <h2 id="cases-heading">{cases.heading}</h2>
          </div>
          <table className={s.casesTable} aria-labelledby="cases-heading">
            <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
            <tbody>
              {caseListings.map(({ slug, listing: { name, note, turnover, result, summary } }) => (
                <tr key={slug}>
                  <th scope="row">
                    <Link href={"/cases/" + slug}>{name}</Link>
                    {note ? <small>{note}</small> : null}
                  </th>
                  <td data-label={cases.columns.turnover} className={s.turnover}>{turnover}</td>
                  <td data-label={cases.columns.result} className={s.result}>{result}</td>
                  <td data-label={cases.columns.summary}>
                    {summary}<Link className={s.caseLink} href={"/cases/" + slug}>{cases.readLink}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className={s.caseCards} aria-labelledby="cases-heading">
            {caseListings.map(({ slug, listing: { name, note, turnover, result, summary } }) => (
              <li key={slug}>
                <h3><Link href={"/cases/" + slug}>{name}</Link></h3>
                {note ? <small>{note}</small> : null}
                <dl>
                  <div><dt>{cases.columns.turnover}</dt><dd>{turnover}</dd></div>
                  <div><dt>{cases.columns.result}</dt><dd className={s.result}>{result}</dd></div>
                </dl>
                <p>{summary}</p>
                <Link className={s.caseLink} href={"/cases/" + slug}>{cases.readLink}</Link>
              </li>
            ))}
          </ul>
          <p className={s.caseNote}>{cases.note}</p>
        </section>
        <section id="work" className={s.work} aria-labelledby="work-heading">
          <div className={s.sectionHeading}>
            <span className={s.eyebrow}>{work.eyebrow}</span>
            <h2 id="work-heading">{work.heading}</h2>
          </div>
          <ol className={s.steps}>
            {work.steps.map(({ duration, title, description }) => (
              <li key={title}><span>{duration}</span><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
          {work.pricing ? <p className={s.pricing}>{work.pricing}</p> : null}
        </section>
        <section id="system" className={s.dark} aria-labelledby="system-heading">
          <div className={s.systemInner}>
            <div className={s.systemCopy}>
              <span className={s.eyebrow}>{system.eyebrow}</span>
              <h2 id="system-heading">{system.heading}</h2>
              <dl className={s.features}>
                {system.features.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
              </dl>
              <div className={s.systemOffer}>
                <div><strong>{system.callTitle}</strong><p>{system.callNote}</p></div>
                <a className={s.lightButton} href="#contact">{system.callLink}</a>
              </div>
            </div>
            <AqliroDemo />
          </div>
        </section>
        <section id="about" className={s.about} aria-labelledby="about-heading">
          <span className={s.eyebrow}>{about.eyebrow}</span>
          <div className={s.aboutCopy}>
            <h2 id="about-heading">{about.heading}</h2>
            <p>{about.firstParagraph}</p>
            <p>{about.secondParagraph}</p>
          </div>
        </section>
        <section id="faq" className={s.faq}>
          <div className={s.faqInner}>
            <h2 className={s.eyebrow}>{faq.eyebrow}</h2>
            <div className={s.questions}>
              {faq.items.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}<span className={s.faqMark} aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className={s.dark} aria-labelledby="contact-heading">
          <div className={s.contactInner}>
            <h2 id="contact-heading">{contact.heading}</h2>
            <p>{contact.description}</p>
            <div className={s.contactLinks}>
              <a className={s.lightButton} href={telegram}>{contact.telegramLink}</a>
              <a href={telegram}>@{contact.telegramUsername.replace(/^@/, "")}</a>
              <a href={"mailto:" + contact.email}>{contact.email}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className={s.dark}>
        <div className={s.footer}><span>{site.name}</span><span>{site.jobTitle}</span></div>
      </footer>
    </div>
  );
}
