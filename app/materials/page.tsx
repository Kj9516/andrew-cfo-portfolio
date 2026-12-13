import { Page, Questions, Hot, Consult, pageMetadata } from "../components";
import copy from "../../content/materials.json";

export const metadata = pageMetadata("/materials", copy.seo);
export default function Materials() {
  return (
    <Page path="/materials">
      <section className="wrap jacket">
        <h1>{copy.title}</h1>
        <div>
          <p>{copy.lead}</p>
        </div>
      </section>
      <section className="vanilla space">
        <div className="wrap resources">
          {copy.resources.map((item) => (
            <article className="pair" key={item.href}>
              <h2>{item.title}</h2>
              <div>
                <p>{item.text}</p>
                <Hot href={item.href}>{item.link}</Hot>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="plum space">
        <div className="wrap pair">
          <h2>{copy.how.heading}</h2>
          <p>{copy.how.text}</p>
        </div>
      </section>
      <section className="faq space wrap">
        <Questions faq={copy.faq} />
      </section>
      <Consult call={copy.cta} />
    </Page>
  );
}
