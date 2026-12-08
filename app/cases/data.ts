import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type CaseListing = {
  slug: string;
  order: number;
  listing: {
    name: string;
    note?: string;
    turnover: string;
    result: string;
    summary: string;
  };
};

export type CaseCopy = CaseListing & {
  published?: boolean;
  eyebrow: string;
  title: string;
  titleNote: string;
  lead: string;
  facts: { label: string; value: string }[];
  sections: Record<string, string>;
  beforeAfter: { before: string; after: string }[];
  steps: { title: string; text: string }[];
  cta: { title: string; text: string };
  note?: string;
  quote?: string;
  chart?: {
    kind: "bars";
    title: string;
    items: { label: string; value: number; display: string }[];
    caption: string;
    resultLabel: string;
    resultValue: string;
    resultNote: string;
  };
  decision?: { title: string; items: { label: string; text: string; tone: string }[] };
  threshold?: { title: string; subtitle: string; text: string; chartLabel: string; caption: string };
  metrics?: { value: string; label: string }[];
  comparisonChart?: {
    title: string;
    items: { label: string; value: number; display: string }[];
    caption: string;
  };
  seo: { title: string; description: string };
};

const contentDirectory = path.join(process.cwd(), "content", "cases");

function readCaseCopy(): CaseCopy[] {
  const items = readdirSync(contentDirectory)
    .filter((fileName) => fileName.endsWith(".json"))
    .map((fileName) => {
      const item = JSON.parse(readFileSync(path.join(contentDirectory, fileName), "utf8")) as CaseCopy;
      if (!item.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || fileName !== `${item.slug}.json`) {
        throw new Error(`Invalid case slug or filename: ${fileName}`);
      }
      if (!Number.isInteger(item.order) || item.order < 1) {
        throw new Error(`Case ${item.slug} needs a positive integer order.`);
      }
      if (!item.listing?.name || !item.listing.turnover || !item.listing.result || !item.listing.summary) {
        throw new Error(`Case ${item.slug} is missing its listing fields.`);
      }
      return item;
    });

  const slugs = items.map(({ slug }) => slug);
  if (new Set(slugs).size !== slugs.length) throw new Error("Case slugs must be unique.");

  return items.filter((item) => item.published !== false).sort((a, b) => a.order - b.order);
}

export function getCaseListings(): CaseListing[] {
  return readCaseCopy();
}

export function getCases(): CaseCopy[] {
  return readCaseCopy();
}

export function getCaseBySlug(slug: string): CaseCopy | undefined {
  return readCaseCopy().find((caseItem) => caseItem.slug === slug);
}
