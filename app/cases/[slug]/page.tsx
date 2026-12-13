import Link from "next/link";
import { notFound } from "next/navigation";
import { getCases, type CaseCopy } from "../data";
import { Page, Consult, Points, Go, pageMetadata } from "../../components";
import { detail } from "../../../content/case-ui.json";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCases().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getCases().find((c) => c.slug === slug);
  return item ? pageMetadata("/cases/" + slug, item.seo, "article") : {};
}

function Evidence({ item }: { item: CaseCopy }) {
  const { chart, quote, quoteCaption, decision } = item;
  if (!chart && !quote && !decision) return null;
  return (
    <div className="vanilla space">
      <div className="wrap">
        {chart && (
          <figure className="ladder">
            <figcaption>{chart.title}</figcaption>
            {chart.items.map((row) => (
              <div className="comparison" key={row.label}>
                <span>{row.label}</span>
                <div className="track" aria-hidden="true">
                  <div style={{ width: row.value + "%" }} />
                </div>
                <b>{row.display}</b>
              </div>
            ))}
            <p>{chart.caption}</p>
          </figure>
        )}
        {quote && (
          <blockquote>
            {quote}
            {quoteCaption && <cite>{quoteCaption}</cite>}
          </blockquote>
        )}
        {decision && (
          <div className="triptych">
            {decision.items.map((step) => (
              <div key={step.label}>
                <h2>{step.label}</h2>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const cases = getCases();
  const item = cases.find((c) => c.slug === slug);
  if (!item) notFound();
  const next = cases[(cases.indexOf(item) + 1) % cases.length];
  return (
    <Page path={"/cases/" + slug}>
      <article>
        <header className="wrap caselead">
          <div className="route">
            <Link href="/cases">{detail.allCases}</Link>
            <span>{item.eyebrow}</span>
          </div>
          <div className="spread">
            <div>
              <h1>{item.title}</h1>
              <p>{item.lead}</p>
            </div>
            <div className="stub">
              <span>{item.stub.label}</span>
              <strong>{item.stub.result}</strong>
              <small>{item.stub.note}</small>
              <i aria-hidden="true" />
            </div>
          </div>
        </header>
        <Evidence item={item} />
        <section className="wrap space pair">
          <h2>{item.sections.work}</h2>
          <Points items={item.steps} />
        </section>
        <section className="plum space">
          <div className="wrap pair">
            <h2>{item.sections.result}</h2>
            <div>
              <p>{item.outcome}</p>
              {item.note && <p className="quiet">{item.note}</p>}
            </div>
          </div>
        </section>
      </article>
      <Consult call={item.cta} />
      {cases.length > 1 && (
        <nav aria-label={detail.otherCase} className="wrap also">
          <Go href={"/cases/" + next.slug}>
            {detail.nextCase} {next.listing.name.split(" · ")[0].toLocaleLowerCase("ru")}
          </Go>
        </nav>
      )}
    </Page>
  );
}
