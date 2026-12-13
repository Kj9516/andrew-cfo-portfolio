"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const clamp = (v: number, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi);

// The glass curve stays a static image when motion is disabled or canvas is unavailable.
export function Glint() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const glass = layer.current;
    const hero = glass?.closest<HTMLElement>(".hero");
    const img = glass?.querySelector("img");
    const canvas = glass?.querySelector("canvas");
    const ctx = canvas?.getContext("2d");
    if (!glass || !hero || !img || !canvas || !ctx) return;
    return animate(glass, hero, img, canvas, ctx);
  }, []);
  return (
    <div className="track mint-track" ref={layer} aria-hidden="true">
      <picture>
        <Image
          src="/mint/hero.webp"
          width={1440}
          height={700}
          loading="eager"
          fetchPriority="low"
          alt=""
        />
      </picture>
      <canvas />
    </div>
  );
}

function animate(
  glass: HTMLElement,
  hero: HTMLElement,
  img: HTMLImageElement,
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const media = matchMedia("(max-width:819px)");
  const control = new AbortController();
  const { signal } = control;
  // Small affine strips share their edges. The line bends near the pointer.
  const flash = 3.8;
  const t0 = performance.now();
  let w = 0,
    h = 0,
    raf = 0,
    last = 0,
    visible = false;
  let x = 0.4,
    y = 0,
    tx = 0.4,
    ty = 0,
    wake = -1e4,
    scrollY = 0,
    swipe = -1e4;
  const kick = () => {
    if (visible && !reduced.matches && !raf && !document.hidden) raf = requestAnimationFrame(draw);
  };
  function draw(now: number) {
    raf = 0;
    if (!visible || reduced.matches || !img.complete || !img.naturalWidth || !w || !h) return;
    if (now - last < 23) {
      kick();
      return;
    }
    const elapsed = (now - t0) * 0.001,
      dt = Math.min(70, now - last),
      s = 1 - Math.exp(-dt / 124);
    last = now;
    const start = clamp(1 - elapsed / flash),
      lead = clamp((now - wake) / 1400),
      impact = clamp((now - swipe) / 1200);
    if (lead >= 1) ty = 0;
    x += (tx - x) * s;
    y += (ty - y) * s;
    const drift = clamp(-hero.getBoundingClientRect().top / hero.offsetHeight);
    scrollY += (drift - scrollY) * s;
    const phone = media.matches,
      scale = phone ? 0.54 : 1;
    function deform(px: number) {
      const u = px / w,
        bend = Math.exp(-30 * (u - x) ** 2);
      const rest = Math.sin(elapsed * 2.24 - 9 * u) * 0.083 * start * start;
      const pulse = Math.sin((impact - u) * 6.28) * Math.sin(impact * Math.PI) * 0.048;
      const roll = scrollY * (0.16 * Math.sin(5 * u - 0.5) + 0.04);
      const d = scale * (rest + pulse + roll + (y * 0.68 - 0.02 * (1 - lead)) * bend);
      const safe = Math.exp(-60 * (u - 0.39) ** 2) * 0.045;
      return h * clamp(d, phone ? -0.082 : u > 0.97 ? -0.023 : -0.062 + safe, 0.135);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const step = Math.max(4, Math.round(w / 108));
    let a = deform(0);
    const f = img.naturalWidth / w;
    for (let p = 0; p < w; p += step) {
      const dx = Math.min(w - p, step),
        b = deform(p + dx);
      ctx.setTransform(1, (b - a) / dx, 0, 1, p, a);
      ctx.drawImage(img, p * f, 0, dx * f, img.naturalHeight, 0, 0, dx, h);
      a = b;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const shine = start > 0 ? 0.58 * Math.sin(Math.PI * (1 - start)) : (1 - lead) * 0.53;
    if (shine > 0.001) {
      ctx.globalCompositeOperation = "source-atop";
      const mx = w * (start > 0 ? (1 - start) * 1.5 - 0.25 : x);
      const gradient = ctx.createLinearGradient(mx - w * 0.16, h * 0.62, mx + w * 0.16, h * 0.38);
      gradient.addColorStop(0, "rgba(255,85,44,0)");
      gradient.addColorStop(0.42, "rgba(255,111,32," + shine * 0.54 + ")");
      gradient.addColorStop(0.52, "rgba(255,217,142," + shine + ")");
      gradient.addColorStop(0.59, "rgba(255,158,58," + shine * 0.4 + ")");
      gradient.addColorStop(1, "rgba(255,85,44,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    }
    if (!glass.classList.contains("loaded")) glass.classList.add("loaded");
    if (
      start > 0 ||
      lead < 1 ||
      impact < 1 ||
      Math.abs(ty - y) > 0.0005 ||
      Math.abs(scrollY - drift) > 0.0005
    )
      kick();
  }
  function resize() {
    glass.classList.remove("loaded");
    if (reduced.matches) return;
    const dpi = Math.min(devicePixelRatio || 1, 2, 2350 / glass.offsetWidth);
    canvas.width = w = Math.round(glass.offsetWidth * dpi);
    canvas.height = h = Math.round(glass.offsetHeight * dpi);
    kick();
  }
  function point(e: { clientX: number; clientY: number }) {
    const r = glass.getBoundingClientRect();
    tx = clamp((e.clientX - r.left) / r.width);
    ty = clamp(((e.clientY - r.top) / r.height - 0.58) * 0.49, -0.125, 0.18);
    wake = performance.now();
    kick();
  }

  hero.addEventListener("pointermove", point, { passive: true, signal });
  hero.addEventListener(
    "pointerdown",
    (e) => {
      swipe = performance.now();
      point(e);
    },
    { passive: true, signal },
  );
  hero.addEventListener(
    "focusin",
    (e) => {
      if (!(e.target instanceof Element)) return;
      const r = e.target.getBoundingClientRect();
      point({ clientX: r.left + r.width * 0.5, clientY: r.bottom });
    },
    { signal },
  );
  hero.addEventListener(
    "pointerleave",
    () => {
      ty = 0;
      kick();
    },
    { signal },
  );
  img.addEventListener("load", resize, { signal });
  reduced.addEventListener("change", resize, { signal });
  document.addEventListener("visibilitychange", kick, { signal });
  window.addEventListener("scroll", kick, { passive: true, signal });
  const size = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
  if (size) size.observe(glass);
  else window.addEventListener("resize", resize, { signal });
  const view =
    "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
          kick();
        })
      : null;
  if (view) view.observe(hero);
  else visible = true;
  resize();
  return () => {
    control.abort();
    view?.disconnect();
    size?.disconnect();
    cancelAnimationFrame(raf);
    glass.classList.remove("loaded");
  };
}
