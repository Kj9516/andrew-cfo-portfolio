"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type PointerEvent, type KeyboardEvent } from "react";
import type { CaseCard } from "../cases/data";
import { Arrow } from "./Arrow";

// The server renders an ordinary list, so the content remains available without JS.
const subscribe = () => () => {};
function useEnhanced() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
function move(key: string, index: number, total: number, vertical = false) {
  if (key === "Home") return 0;
  if (key === "End") return total - 1;
  if (key === "ArrowRight" || (vertical && key === "ArrowDown")) return (index + 1) % total;
  if (key === "ArrowLeft" || (vertical && key === "ArrowUp")) return (index + total - 1) % total;
}
const two = (n: number) => String(n).padStart(2, "0");
type Gesture = { x: number; y: number; id: number; active: boolean };
type Story = { slug: string; card: CaseCard };

export function Stories({
  items,
  previous,
  next,
  label,
}: {
  items: Story[];
  previous: string;
  next: string;
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const block = useRef(0);
  const total = items.length;
  const active = useEnhanced() && total > 1;
  if (!total) return null;
  const counter = two(index + 1) + " / " + two(total);
  function select(n: number) {
    const i = (n + total) % total;
    setIndex(i);
    const target = box.current;
    if (target?.contains(document.activeElement)) {
      requestAnimationFrame(() =>
        target.querySelectorAll<HTMLAnchorElement>(".story a")[i]?.focus({ preventScroll: true }),
      );
    }
  }
  function keyboard(e: KeyboardEvent<HTMLDivElement>) {
    if (!active || e.altKey || e.metaKey || e.ctrlKey) return;
    const label = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-choose]");
    const n = move(e.key, label ? Number(label.dataset.choose) : index, total);
    if (n === undefined) return;
    e.preventDefault();
    select(n);
    if (label)
      e.currentTarget
        .querySelectorAll<HTMLButtonElement>("[data-choose]")
        [n]?.focus({ preventScroll: true });
  }
  function down(e: PointerEvent<HTMLDivElement>) {
    if (!active || !e.isPrimary || e.button !== 0) return;
    block.current = 0;
    gesture.current = { x: e.clientX, y: e.clientY, id: e.pointerId, active: false };
  }
  function drag(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x,
      dy = e.clientY - g.y;
    if (!g.active) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 6) {
        gesture.current = null;
        return;
      }
      if (Math.abs(dx) < 8) return;
      g.active = true;
      e.currentTarget.setPointerCapture(g.id);
      e.currentTarget.classList.add("dragging");
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      e.currentTarget.style.setProperty("--drag", Math.max(-160, Math.min(160, dx * 0.57)) + "px");
    }
  }
  function end(e: PointerEvent<HTMLDivElement>) {
    // A nested link loses its implicit touch capture when the carousel takes it.
    // Only a loss on the carousel itself cancels the gesture.
    if (e.type === "lostpointercapture" && e.target !== e.currentTarget) return;
    const g = gesture.current;
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x;
    gesture.current = null;
    e.currentTarget.classList.remove("dragging");
    e.currentTarget.style.removeProperty("--drag");
    if (g.active && e.type === "pointerup") {
      block.current = e.timeStamp + 350;
      if (Math.abs(dx) > 34) select(index + (dx < 0 ? 1 : -1));
    }
  }

  return (
    <div
      className={active ? "showroom ready" : "showroom"}
      aria-label={label}
      role="region"
      aria-roledescription={active ? "Карусель" : undefined}
      onKeyDown={keyboard}
    >
      <div className="console" hidden={!active}>
        <div className="names">
          {items.map(({ slug, card }, i) => (
            <button
              key={slug}
              type="button"
              data-choose={i}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {card.name}
            </button>
          ))}
        </div>
        <div className="prevnext">
          <button type="button" aria-label={previous} data-back="" onClick={() => select(index - 1)}>
            <Arrow small />
          </button>
          <span
            className="counter"
            aria-live="polite"
            aria-atomic="true"
            aria-label={counter + ": " + items[index].card.name}
          >
            {counter}
          </span>
          <button type="button" aria-label={next} data-next="" onClick={() => select(index + 1)}>
            <Arrow small />
          </button>
        </div>
      </div>
      <div
        className="carousel"
        ref={box}
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={down}
        onPointerMove={drag}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
        onClickCapture={(e) => {
          if (!active) return;
          const story = (e.target as Element).closest<HTMLElement>("[data-story]");
          if (e.detail && e.timeStamp < block.current) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          if (story && Number(story.dataset.story) !== index) {
            e.preventDefault();
            e.stopPropagation();
            select(Number(story.dataset.story));
          }
        }}
      >
        {items.map(({ slug, card }, i) => {
          const offset = (total + i - index) % total;
          const pos = offset === total - 1 ? -1 : Math.min(2, offset);
          const hidden = active && index !== i;
          return (
            <article
              key={slug}
              className={"story color" + (i % 4)}
              data-story={i}
              data-pos={active ? pos : undefined}
              aria-label={card.name}
              aria-hidden={hidden}
            >
              <Link href={"/cases/" + slug} tabIndex={hidden ? -1 : 0} draggable={false}>
                <h3>
                  {card.name}
                  <Arrow small />
                </h3>
                <Image
                  className={"gem " + card.art}
                  alt=""
                  src={"/mint/" + card.art + ".webp"}
                  width={700}
                  height={700}
                  loading={active && Math.abs(pos) < 2 ? "eager" : "lazy"}
                />
                <div className="mark">
                  <span>{card.label}</span>
                  <strong>
                    {card.amount}
                    <small>{card.unit}</small>
                  </strong>
                </div>
                <p>{card.summary}</p>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}

const phases = [
  { art: "pulse", path: "M24 106 C92 106 80 33 159 33 S242 97 303 97 S407 41 496 41" },
  {
    art: "share",
    path: "M24 35 H141 Q157 35 157 54 V66 Q157 85 174 85 H305 Q320 85 320 102 V108 Q320 122 337 122 H496",
  },
  {
    art: "rhythm",
    path: "M24 45 H112 Q132 45 132 65 V110 Q132 130 152 130 H325 Q345 130 345 108 V42 Q345 22 366 22 H496",
  },
];
type Demo = {
  heading: string;
  steps: { label: string; ends: string[]; title: string; description: string }[];
};
export function AqliroDemo({ demo }: { demo: Demo }) {
  const [index, setIndex] = useState(0);
  const enhanced = useEnhanced();
  return (
    <div className="lab">
      <div className="selector">
        <p>{demo.heading}</p>
        <div className="choices" aria-label="Этап сделки" role="group" hidden={!enhanced}>
          {demo.steps.map((step, i) => (
            <button
              key={step.label}
              type="button"
              id={"mode" + i}
              aria-controls={"panel" + i}
              data-mode={i}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => {
                const n = move(e.key, i, demo.steps.length, true);
                if (n === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
                e.preventDefault();
                setIndex(n);
                e.currentTarget.parentElement
                  ?.querySelectorAll("button")
                  [n]?.focus({ preventScroll: true });
              }}
            >
              <small>{two(i + 1)}</small>
              {step.label}
            </button>
          ))}
        </div>
      </div>
      <div className={enhanced ? "panels motion" : "panels"}>
        {demo.steps.map((step, i) => {
          const { art, path } = phases[i % phases.length];
          const show = !enhanced || i === index;
          return (
            <article
              key={step.label}
              className={"module" + (enhanced && show ? " selected" : "")}
              id={"panel" + i}
              aria-labelledby={enhanced ? "mode" + i : undefined}
              aria-hidden={!show}
              style={{ visibility: show ? "visible" : "hidden" }}
            >
              <div className={"module-art color" + (i % 4)}>
                <Image
                  className={"gem " + art}
                  alt=""
                  width={700}
                  height={700}
                  loading={enhanced && show ? "eager" : "lazy"}
                  src={"/mint/" + art + ".webp"}
                />
                <svg viewBox="0 0 520 155" aria-hidden="true" fill="none">
                  <path d={path} stroke="white" strokeWidth="3" pathLength="1" />
                </svg>
                <div className="ends">
                  {step.ends.map((label) => (
                    <span key={label}>{label}</span>
                  ))}
                </div>
              </div>
              <div className="module-body">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
