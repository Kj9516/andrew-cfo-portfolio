import Link from "next/link";
import { Page, Arrow, Consult, pageMetadata } from "../components";
import { getCases } from "./data";
import { catalog } from "../../content/case-ui.json";

export const metadata = pageMetadata("/cases", catalog.seo);

export default function Cases() {
  return (
    <Page path="/cases">
      <section className="wrap jacket">
        <h1>{catalog.heading}</h1>
        <div>
          <p>{catalog.description}</p>
        </div>
      </section>
      <section className="vanilla space">
        <div className="wrap">
          <div className="portfolio">
            {getCases().map(({ slug, listing }) => (
              <Link key={slug} className="entry" href={"/cases/" + slug}>
                <span className="company">
                  {listing.name}
                  <small>{listing.turnover}</small>
                </span>
                <span className="entry-story">
                  <b>{listing.question}</b>
                  <span>{listing.summary}</span>
                </span>
                <span className="count">
                  {listing.result}
                  <small>{listing.resultNote}</small>
                </span>
                <Arrow />
              </Link>
            ))}
          </div>
          <p className="quiet">{catalog.disclaimer}</p>
        </div>
      </section>
      <Consult call={catalog.cta} />
    </Page>
  );
}
