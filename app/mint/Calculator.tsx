"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type home from "../../content/home.json";

const sales = 5_000_000,
  variablePercent = 60,
  fixed = 1_500_000;
const required = (fixed * 100) / (100 - variablePercent);
const breakEven = Math.round(((sales - required) * 100) / sales);
const money = new Intl.NumberFormat("ru-RU");
const rub = (amount: number) => money.format(Math.abs(amount)).replace(/\s/g, "\u00a0") + "\u00a0₽";

function SalesGraph({ fall }: { fall: number }) {
  const svg = useRef<SVGSVGElement>(null);
  const current = useRef(20);
  useEffect(() => {
    const graph = svg.current;
    if (!graph) return;
    const line = graph.querySelector(".profit-line")!,
      limit = graph.querySelector(".drop-line")!,
      marker = graph.querySelector("circle")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      previous = 0;
    function draw(t: number) {
      const dt = previous ? Math.min(t - previous, 64) : 16;
      previous = t;
      current.current += (fall - current.current) * (1 - Math.exp(-dt / 65));
      if (reduced.matches || Math.abs(current.current - fall) < 0.1) current.current = fall;
      const x = 5.6 * current.current,
        y = 10 + 1.11 * current.current;
      line.setAttribute("d", "M0 10L" + x + " " + y);
      limit.setAttribute("d", "M" + x + " " + y + "V132");
      marker.setAttribute("cx", String(x));
      marker.setAttribute("cy", String(y));
      if (current.current !== fall) frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
    return () => cancelAnimationFrame(frame);
  }, [fall]);
  return (
    <div className="motion-chart" aria-hidden="true">
      <svg ref={svg} viewBox="0 0 560 132" preserveAspectRatio="none">
        <path className="axis" d="M0 38H560" />
        <path className="profit-line" d="M0 10L112 32.2" />
        <path className="drop-line" d="M112 32.2V132" />
        <circle cx="112" cy="32.2" r="5" />
      </svg>
    </div>
  );
}

export function Calculator({ copy }: { copy: typeof home.calculator }) {
  const [fall, setFall] = useState(20);
  const revenue = (sales * (100 - fall)) / 100;
  const variable = (revenue * variablePercent) / 100;
  const profit = revenue - variable - fixed;
  const status = profit < 0 ? "loss" : profit > 0 ? "profit" : "even";
  const lead = profit < 0 ? "−" : profit > 0 ? "+" : "";
  const impact = (profit > 0 ? copy.less : profit === 0 ? copy.exact : copy.more).replace(
    "{sum}",
    rub(revenue - required),
  );
  return (
    <section className="plum simulator" data-r3="calculator" id="sales" aria-labelledby="sales-heading">
      <div className="wrap">
        <h2 id="sales-heading">
          {copy.heading}{" "}
          <span className="drop">
            {copy.by}
            {"\u00a0"}
            <output htmlFor="fall" id="percent">
              {fall}%
            </output>
          </span>
        </h2>
        <p id="inputs">
          <strong>{copy.notice}</strong> {copy.scenario}
        </p>
        <div className="measure">
          <label htmlFor="fall">{copy.label}</label>
          <div className="ruler">
            <input
              id="fall"
              type="range"
              min={0}
              max={100}
              step={1}
              value={fall}
              aria-describedby="inputs"
              aria-valuetext={"На " + fall + "%"}
              style={{ "--selected": fall / 100 } as CSSProperties}
              onChange={(e) => setFall(e.currentTarget.valueAsNumber)}
            />
            <div className="marks">
              <span>0%</span>
              <button id="even" type="button" title={copy.evenTitle} onClick={() => setFall(breakEven)}>
                {copy.even}
              </button>
              <span>100%</span>
            </div>
          </div>
        </div>
        <SalesGraph fall={fall} />
        <div className="proof" data-state={status}>
          <dl>
            <div>
              <dt>{copy.labels[0]}</dt>
              <dd id="turnover">{rub(revenue)}</dd>
            </div>
            <div>
              <dt>{copy.labels[1]}</dt>
              <dd id="variable">
                {variable ? "−" : ""}
                {rub(variable)}
              </dd>
            </div>
            <div>
              <dt>{copy.labels[2]}</dt>
              <dd>−{rub(fixed)}</dd>
            </div>
          </dl>
          <div className="bottom-line" role="status" aria-atomic="true">
            <span id="nature">{profit < 0 ? copy.loss : profit > 0 ? copy.profit : copy.zero}</span>
            <strong data-r3="result">
              {lead}
              {rub(profit)}
            </strong>
            <p id="impact">{impact}</p>
          </div>
        </div>
        <details className="explain">
          <summary>{copy.explain}</summary>
          {copy.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </details>
      </div>
    </section>
  );
}
