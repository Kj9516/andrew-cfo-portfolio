import Link from "next/link";
import { Page, pageMetadata } from "../../../../components";
import app from "../../../../../content/finance-ai.json";
import policy from "../../../../../content/finance-ai-privacy.json";

const path = "/apps/ai/finance-ai/privacy";
export const metadata = pageMetadata(path, policy.seo, "article");

function Email() {
  return <a href={"mailto:" + app.email}>{app.email}</a>;
}
function PolicyText({ text }: { text: string }) {
  const google = "myaccount.google.com/connections";
  const link = text.includes(google) ? google : text.includes(app.email) ? app.email : null;
  if (!link) return text;
  const [before, after] = text.split(link);
  return (
    <>
      {before}
      {link === google ? (
        <a href={"https://" + google} target="_blank" rel="noopener noreferrer">
          {google}
        </a>
      ) : (
        <Email />
      )}
      {after}
    </>
  );
}

export default function Privacy() {
  return (
    <Page path={path}>
      <article>
        <header className="wrap apphead">
          <p>{policy.kicker}</p>
          <h1>{policy.title}</h1>
          <p>{policy.effective}</p>
          <p>{policy.lead}</p>
        </header>
        <div className="vanilla space">
          <div className="wrap legal">
            <nav aria-label="Разделы политики конфиденциальности">
              <b>{policy.toc}</b>
              {policy.sections.map((s) => (
                <a key={s.id} href={"#" + s.id}>
                  {s.label}
                </a>
              ))}
            </nav>
            <div>
              {policy.sections.map((s, index) => (
                <section id={s.id} key={s.id}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h2>{s.title}</h2>
                    {s.paragraphs.map((p) => (
                      <p key={p}>
                        <PolicyText text={p} />
                      </p>
                    ))}
                    {s.items && (
                      <ul>
                        {s.items.map((label) => (
                          <li key={label}>{label}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap space">
          <div>
            {policy.returnLabel} <Link href="/apps/ai/finance-ai">{policy.appLink}</Link>
          </div>
          <div>
            {policy.contact} <Email />
          </div>
        </div>
      </article>
    </Page>
  );
}
