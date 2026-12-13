import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Call, Point } from "../components";

export type CaseCard = {
  name: string;
  label: string;
  amount: string;
  unit?: string;
  summary: string;
  art: "share" | "exit" | "rhythm" | "cycle" | "pulse";
};
export type CaseCopy = {
  slug: string;
  order: number;
  published?: boolean;
  card: CaseCard;
  listing: {
    name: string;
    turnover: string;
    result: string;
    summary: string;
    question: string;
    resultNote: string;
  };
  eyebrow: string;
  title: string;
  lead: string;
  stub: { label: string; result: string; note: string };
  sections: { work: string; result: string };
  steps: Point[];
  outcome: string;
  note?: string;
  cta: Call;
  quote?: string;
  quoteCaption?: string;
  chart?: {
    kind: "bars";
    title: string;
    items: { label: string; value: number; display: string }[];
    caption: string;
  };
  decision?: { items: { label: string; text: string }[] };
  seo: { title: string; description: string };
};

const directory = path.join(process.cwd(), "content", "cases");
export function getCases(): CaseCopy[] {
  return readdirSync(directory)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      const item = JSON.parse(readFileSync(path.join(directory, file), "utf8")) as CaseCopy;
      if (!item.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || file !== item.slug + ".json") {
        throw new Error("Invalid case slug or filename: " + file);
      }
      if (item.published === false) return item;
      if (!Number.isInteger(item.order) || item.order < 1)
        throw new Error(file + ": order must be a positive integer");
      if (
        !item.listing?.name ||
        !item.listing.turnover ||
        !item.listing.result ||
        !item.listing.summary ||
        !item.card?.name ||
        !item.steps?.length ||
        !item.cta?.link ||
        !item.seo?.title
      ) {
        throw new Error(file + ": check listing, card, steps, cta and seo");
      }
      if (!["share", "exit", "rhythm", "cycle", "pulse"].includes(item.card.art))
        throw new Error(file + ": unknown card.art");
      if (item.chart?.items.some((x) => !Number.isFinite(x.value) || x.value < 0 || x.value > 100))
        throw new Error(file + ": chart values are percentages from 0 to 100");
      return item;
    })
    .filter((item) => item.published !== false)
    .sort((a, b) => a.order - b.order);
}
