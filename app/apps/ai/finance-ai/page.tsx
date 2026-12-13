import { Page, Go, Points, pageMetadata } from "../../../components";
import app from "../../../../content/finance-ai.json";

const path = "/apps/ai/finance-ai";
export const metadata = pageMetadata(path, app.seo);

export default function FinanceAiPage() {
  return (
    <Page path={path}>
      <article>
        <header className="wrap apphead">
          <span>{app.kicker}</span>
          <h1>{app.title}</h1>
          <p>{app.lead}</p>
        </header>
        <section className="vanilla space">
          <div className="wrap pair">
            <div>
              <h2>{app.heading}</h2>
              <p>{app.text}</p>
            </div>
            <Points items={app.points} ordered={false} />
          </div>
        </section>
        <section className="wrap pair space">
          <h2>{app.revoke}</h2>
          <div>
            <p>{app.policyInfo}</p>
            <Go href={path + "/privacy"}>{app.policyLink}</Go>
            <p>
              {app.contact} <a href={"mailto:" + app.email}>{app.email}</a>
            </p>
          </div>
        </section>
      </article>
    </Page>
  );
}
