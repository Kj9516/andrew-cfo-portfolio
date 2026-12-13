import { Page, Go, Hot, Consult, pageMetadata } from "../components";
import copy from "../../content/pricing.json";

export const metadata = pageMetadata("/pricing", copy.seo);
export default function Pricing() {
  return (
    <Page path="/pricing">
      <section className="wrap jacket">
        <h1>{copy.title}</h1>
        <div>
          <p>
            <strong>{copy.startingAt}</strong> {copy.lead}
          </p>
        </div>
      </section>
      <section className="vanilla space">
        <div className="wrap plans">
          <h2>{copy.heading}</h2>
          {copy.plans.map((plan, index) => (
            <details key={plan.title} open={index === 0}>
              <summary>
                <span>
                  {plan.title}
                  <small>{plan.benefit}</small>
                </span>
                <b>
                  {plan.price} <small>{plan.period}</small>
                </b>
              </summary>
              <div className="scope">
                <ul>
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Hot>{plan.link}</Hot>
              </div>
            </details>
          ))}
          <p className="quiet">{copy.note}</p>
          <Go href="/formats/regular-support">{copy.regular}</Go>
        </div>
      </section>
      <section className="plum space">
        <div className="wrap pair">
          <h2>{copy.project.heading}</h2>
          <div>
            {copy.project.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Go href="/formats/project-implementation">{copy.project.link}</Go>
          </div>
        </div>
      </section>
      <Consult call={copy.cta} />
    </Page>
  );
}
