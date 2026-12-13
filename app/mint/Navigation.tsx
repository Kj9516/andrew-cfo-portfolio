"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Menu({
  children,
  brand,
  openLabel,
  closeLabel,
}: {
  children: ReactNode;
  brand: ReactNode;
  openLabel: string;
  closeLabel: string;
}) {
  const top = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (e.target instanceof Node && !top.current?.contains(e.target)) setOpen(false);
    }
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <header
      ref={top}
      className={"top wrap" + (open ? " expanded" : "")}
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest("a")) setOpen(false);
      }}
    >
      {brand}
      <button
        id="toggle"
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        <span>{open ? closeLabel : openLabel}</span>
        <i />
      </button>
      {children}
    </header>
  );
}

// The paper surfaces react to the viewport; wheel and touch scrolling remain native.
export function PaperMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sheets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".simulator > .wrap,#faq > .wrap,.lab,.formats,.consult,.comparison,.ladder,.points",
      ),
    );
    let frame = 0;
    const paint = () => {
      frame = 0;
      const depth = sheets.map((s) =>
        Math.min(1, Math.max(0, (s.getBoundingClientRect().top / window.innerHeight - 0.08) / 0.86)),
      );
      sheets.forEach((sheet, n) => {
        const t = reduced.matches ? 0 : depth[n] ** 2;
        sheet.classList.add("paper-motion");
        sheet.style.setProperty("--turn", (n % 2 ? 2.1 : -2.1) * t + "deg");
        sheet.style.setProperty("--scale", String(1 - t * 0.04));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const controller = new AbortController();
    const { signal } = controller;
    paint();
    reduced.addEventListener("change", request, { signal });
    window.addEventListener("scroll", request, { passive: true, signal });
    window.addEventListener("resize", request, { signal });
    document.addEventListener("toggle", request, { capture: true, signal });
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const e of entries)
                if (e.isIntersecting) {
                  e.target.classList.add("present");
                  observer?.unobserve(e.target);
                }
            },
            { threshold: 0.13 },
          )
        : null;
    document
      .querySelectorAll(".formats,.portfolio,.comparison,.ladder,.points")
      .forEach((el) => observer?.observe(el));
    return () => {
      controller.abort();
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
