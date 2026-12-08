import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseBySlug, getCases } from "../data";
import { CaseFooter, CaseHeader } from "../chrome";
import styles from "../cases.module.css";
import detail from "./case.module.css";
import ui from "../../../content/case-ui.json";
import home from "../../../content/home.json";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCases().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return {};
  return {
    title: item.seo.title,
    description: item.seo.description,
    alternates: { canonical: `/cases/${item.slug}` },
    openGraph: { title: item.seo.title, description: item.seo.description, url: `/cases/${item.slug}`, type: "article" },
  };
}

export default async function CasePage({ params }: PageProps) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) notFound();
  const maxBar = Math.max(...(item.chart?.items ?? item.comparisonChart?.items ?? []).map(({ value }) => value), 1);
  const contactUrl = `https://t.me/${encodeURIComponent(home.contact.telegramUsername.replace(/^@/, ""))}`;

  return (
    <main className={styles.page}>
      <CaseHeader />
      <article className={detail.casePage}>
        <div className={detail.caseTopline}>
          <Link className={detail.back} href="/cases">{ui.detail.allCases}</Link>
          <span>{item.eyebrow}</span>
        </div>
        <header className={detail.hero}>
          <div className={detail.heroText}>
            <p className={detail.kicker}>{ui.detail.caseCounter.replace("{current}", String(item.order).padStart(2, "0")).replace("{total}", String(getCases().length).padStart(2, "0"))}</p>
            <h1>{item.title}<small>{item.titleNote}</small></h1>
            <p className={detail.lead}>{item.lead}</p>
            {item.quote ? <blockquote>«{item.quote}»<small>{ui.detail.quoteCaption}</small></blockquote> : null}
            <Link className={detail.heroCta} href={contactUrl} target="_blank" rel="noreferrer">{ui.detail.meetingOffer} <span aria-hidden="true">↗</span></Link>
          </div>
          <div className={detail.heroMetric} aria-hidden="true">
            <span>{item.listing.name}</span>
            <strong>{item.listing.turnover}</strong>
            <small>{ui.detail.turnoverLabel}</small>
            <div className={detail.metricRule} />
            <span>{ui.detail.resultLabel}</span>
            <b>{item.listing.result}</b>
          </div>
        </header>

        <section className={detail.facts} aria-label={ui.detail.factsLabel}>
          {item.facts.map((fact) => <div key={fact.label}><span>{fact.label}</span><p>{fact.value}</p></div>)}
        </section>

        <section className={detail.section} aria-labelledby="case-before-after">
          <div className={detail.sectionTitle}><span>01 / {item.sections.pain}</span><h2 id="case-before-after">{item.sections.change}</h2></div>
          <div className={detail.comparison}>
            {item.beforeAfter.map((pair, index) => <div className={detail.comparisonRow} key={`${index}-${pair.before}`}>
              <div><span>{ui.detail.before}</span><p>{pair.before}</p></div>
              <span className={detail.arrow} aria-hidden="true">→</span>
              <div><span>{ui.detail.after}</span><p>{pair.after}</p></div>
            </div>)}
          </div>
        </section>

        {item.chart ? <section className={`${detail.section} ${detail.chartSection}`} aria-labelledby="case-chart-title">
          <div className={detail.sectionTitle}><span>02 / {ui.detail.dynamics}</span><h2 id="case-chart-title">{item.chart.title}</h2></div>
          <div className={detail.chartPanel}>
            <div className={detail.bars} role="img" aria-label={`${item.chart.title}: ${item.chart.items.map((bar) => `${bar.label} ${bar.display}`).join(", ")}`}>
              {item.chart.items.map((bar) => <div className={detail.barColumn} key={bar.label}>
                <strong>{bar.display}</strong>
                <div className={detail.barTrack}><div style={{ height: `${(bar.value / maxBar) * 100}%` }} /></div>
                <span>{bar.label}</span>
              </div>)}
            </div>
            <div className={detail.chartCaption}><p>{item.chart.caption}</p><div><span>{item.chart.resultLabel}</span><strong>{item.chart.resultValue}</strong><small>{item.chart.resultNote}</small></div></div>
          </div>
        </section> : null}

        {item.metrics ? <section className={`${detail.section} ${detail.metricSection}`} aria-labelledby="case-metrics-title">
          <div className={detail.sectionTitle}><span>02 / {ui.detail.calculation}</span><h2 id="case-metrics-title">{item.sections.capital}</h2></div>
          <div className={detail.metricsGrid}>{item.metrics.map((metric) => <div key={metric.value}><strong>{metric.value}</strong><p>{metric.label}</p></div>)}</div>
          {item.comparisonChart ? <div className={detail.chartPanel}>
            <div className={detail.chartHeading}><span>{ui.detail.compare}</span><h3>{item.comparisonChart.title}</h3></div>
            <div className={detail.horizontalBars} role="img" aria-label={`${item.comparisonChart.title}: ${item.comparisonChart.items.map((bar) => `${bar.label} ${bar.display}`).join(", ")}`}>
              {item.comparisonChart.items.map((bar) => <div className={detail.horizontalBar} key={bar.label}><span>{bar.label}</span><div><i style={{ width: `${(bar.value / maxBar) * 100}%` }} /></div><strong>{bar.display}</strong></div>)}
            </div>
            <p className={detail.chartNote}>{item.comparisonChart.caption}</p>
          </div> : null}
        </section> : null}

        {item.decision ? <section className={`${detail.section} ${detail.decisionSection}`} aria-labelledby="case-decision-title">
          <div className={detail.sectionTitle}><span>02 / {ui.detail.scenarios}</span><h2 id="case-decision-title">{item.decision.title}</h2></div>
          <div className={detail.decisionGrid}>{item.decision.items.map((option) => <article className={detail[`decision_${option.tone}` as "decision_muted" | "decision_accent" | "decision_risk"]} key={option.label}><span>{option.label}</span><p>{option.text}</p></article>)}</div>
        </section> : null}

        {item.threshold ? <section className={`${detail.section} ${detail.thresholdSection}`} aria-labelledby="case-threshold-title">
          <div className={detail.sectionTitle}><span>02 / {ui.detail.payments}</span><h2 id="case-threshold-title">{item.threshold.title}</h2></div>
          <div className={detail.thresholdPanel}>
            <div><span>{item.threshold.subtitle}</span><p>{item.threshold.text}</p></div>
            <div className={detail.thresholdVisual} role="img" aria-label={item.threshold.chartLabel}>
              <div className={detail.thresholdAxis}><i /><i /><i /><i /></div>
              <div className={detail.thresholdLine} />
              <div className={detail.thresholdMin} />
              <span>{ui.detail.balanceLabel}</span>
            </div>
            <small>{item.threshold.caption}</small>
          </div>
        </section> : null}

        <section className={detail.section} aria-labelledby="case-process-title">
          <div className={detail.sectionTitle}><span>03 / {ui.detail.process}</span><h2 id="case-process-title">{item.sections.work}</h2></div>
          <ol className={detail.steps}>
            {item.steps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}
          </ol>
        </section>

        <section className={detail.cta}>
          <div><span>{ui.detail.ctaEyebrow}</span><h2>{item.cta.title}</h2><p>{item.cta.text}</p><small>@{home.contact.telegramUsername.replace(/^@/, "")} · {ui.detail.contactDuration}</small></div>
          <Link href={contactUrl} target="_blank" rel="noreferrer">{ui.detail.writeTelegram} <span aria-hidden="true">↗</span></Link>
        </section>
        {item.note ? <p className={detail.note}>{item.note}</p> : null}
        <nav className={detail.nextCase} aria-label={ui.detail.allCasesNavLabel}>
          <Link href="/cases">{ui.detail.returnToCases}</Link>
          {getCases().filter((other) => other.slug !== item.slug).map((other) => <Link href={`/cases/${other.slug}`} key={other.slug}>{other.listing.name} ↗</Link>)}
        </nav>
      </article>
      <CaseFooter />
    </main>
  );
}
