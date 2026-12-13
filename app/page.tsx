import Image from "next/image";
import {
  site,
  hero,
  calculator,
  cases,
  work,
  system,
  about,
  materials,
  faq,
  contact,
} from "../content/home.json";
import { getCases } from "./cases/data";
import { Page, Header, Hot, Go, Consult, Questions } from "./components";
import { Calculator } from "./mint/Calculator";
import { Stories, AqliroDemo } from "./mint/Stories";
import { Glint } from "./mint/Glint";
import { Portrait } from "./mint/Portrait";
import "./mint/issue.css";
import "./mint/portrait.css";
import "./mint/motion-components.css";
import "./mint/mint-motion.css";

function Introduction() {
  const [first, ...rest] = hero.heading.split(" ");
  return (
    <section className="hero" data-r3="hero">
      <Header />
      <Glint />
      <div className="launch wrap" id="intro" tabIndex={-1}>
        <div className="banner">
          <div className="stock" aria-hidden="true">
            <div className="fold" />
          </div>
          <h1 aria-label={hero.heading + " " + hero.stamp}>
            <span>{first}</span> <span>{rest.join(" ")}</span> <b className="imprint">{hero.stamp}</b>
          </h1>
        </div>
        <div className="pitch">
          <p className="reader">{hero.eyebrow}</p>
          <Portrait alt={hero.photoAlt} />
          <div className="explanation">
            <p>{hero.description}</p>
            <a className="byline" href="#aqliro">
              {hero.systemNote}
            </a>
          </div>
          <div className="invitation">
            <Hot>{hero.callLink}</Hot>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseShelf() {
  const items = getCases().map(({ slug, card }) => ({ slug, card }));
  if (!items.length) return null;
  return (
    <section id="cases" className="vanilla space" data-r3="cases">
      <div className="wrap">
        <div className="pair">
          <h2>{cases.heading}</h2>
          <p>{cases.description}</p>
        </div>
        <Stories items={items} previous={cases.previous} next={cases.next} label={cases.heading} />
        <p className="quiet">{cases.note}</p>
        <Go href="/cases">{cases.readLink}</Go>
      </div>
    </section>
  );
}

function Accounting() {
  return (
    <section
      id="aqliro"
      className="purple space"
      data-r3="aqliro"
      tabIndex={-1}
      aria-labelledby="system-name"
    >
      <div className="wrap" id="system">
        <div className="core-head">
          <h2 id="system-name">{system.heading}</h2>
          <p>{system.description}</p>
        </div>
        <div className="source">
          <h3>{system.how}</h3>
          <div>
            {system.features.map((f) => (
              <p key={f.title}>
                <b>{f.title}</b>
                {f.description.startsWith("—") ? "\u00a0" : " "}
                {f.description}
              </p>
            ))}
          </div>
        </div>
        <AqliroDemo demo={system.demo} />
        <div className="source transfer">
          <h3>{system.handover}</h3>
          <div>
            {system.terms.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Formats() {
  const price = work.pricing;
  return (
    <section className="vanilla space" id="process">
      <div className="wrap" id="work">
        <h2 id="formats">{work.heading}</h2>
        <div className="formats">
          {work.steps.map((step) => (
            <article key={step.slug}>
              <h3>{step.title}</h3>
              <div>
                <p>{step.description}</p>
                <Go href={"/formats/" + step.slug}>{step.link}</Go>
              </div>
            </article>
          ))}
        </div>
        {price && (
          <div className="pair rates" id="prices">
            <h2>{price.heading}</h2>
            <div>
              <p>
                <strong>{price.startingAt}</strong> {price.description}
              </p>
              <p>{price.project}</p>
              <Go href="/pricing">{price.link}</Go>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const showStore = getCases().some((item) => item.slug === "internet-shop");
  return (
    <Page path="/">
      <Introduction />
      <Calculator copy={calculator} />
      <CaseShelf />
      <Accounting />
      <Consult home call={{ title: system.callTitle, text: system.callNote, link: system.callLink }} />
      <Formats />
      <section id="about" className="plum space">
        <div className="wrap intro">
          <h2>{about.heading}</h2>
          <div className="bio">
            <figure>
              <Image
                loading="lazy"
                src="/portfolio/andrey-suslenkov.jpg"
                width={1000}
                height={1000}
                alt={site.name}
              />
              <figcaption>{site.name}</figcaption>
            </figure>
            <p>{about.firstParagraph}</p>
            <div>
              <p>{about.secondParagraph}</p>
              {showStore && <Go href="/cases/internet-shop">{about.link}</Go>}
            </div>
          </div>
        </div>
      </section>
      <section id="materials" className="wrap space pair">
        <h2>{materials.heading}</h2>
        <div>
          <p>{materials.description}</p>
          <Go href="/materials">{materials.link}</Go>
        </div>
      </section>
      <section id="faq" className="vanilla">
        <div className="faq wrap space">
          <Questions faq={faq} />
        </div>
      </section>
      <section id="contacts" className="wrap space pair contacts">
        <h2 id="contact">{contact.heading}</h2>
        <div>
          <p>{contact.description}</p>
          <Hot>{contact.telegramLink}</Hot>
          <a className="mail" href={"mailto:" + contact.email}>
            {contact.email}
          </a>
        </div>
      </section>
    </Page>
  );
}
