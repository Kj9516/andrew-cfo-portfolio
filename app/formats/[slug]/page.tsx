import { notFound } from "next/navigation";
import { Page, Go, Hot, Points, Consult, pageMetadata } from "../../components";
import project from "../../../content/project-implementation.json";
import ongoing from "../../../content/regular-support.json";

const formats = [project, ongoing];
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return formats.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const format = formats.find((item) => item.slug === slug);
  return format ? pageMetadata("/formats/" + slug, format.seo) : {};
}

export default async function FormatPage({ params }: Props) {
  const { slug } = await params;
  const format = formats.find((item) => item.slug === slug);
  if (!format) notFound();
  const other = slug === project.slug ? ongoing : project;
  return (
    <Page path={"/formats/" + slug}>
      <section className="wrap jacket">
        <h1>{format.title}</h1>
        <div>
          <p>{format.lead}</p>
          <Hot>{format.callLink}</Hot>
        </div>
      </section>
      <section className="space vanilla">
        <div className="wrap pair">
          <div>
            <h2>{format.heading}</h2>
            <p>{format.explanation}</p>
            <Go href="/pricing">{format.pricing}</Go>
          </div>
          <Points items={format.steps} />
        </div>
      </section>
      <section className="space plum">
        <div className="wrap pair">
          <h2>{format.after.title}</h2>
          <div>
            <p>{format.after.text}</p>
            <Go href={"/formats/" + other.slug}>{format.after.link}</Go>
          </div>
        </div>
      </section>
      <Consult call={format.cta} />
    </Page>
  );
}
