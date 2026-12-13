"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Render the complete diagram without JS. Only enhance it for visitors who want motion.
export function PuzzlePlayer({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current;
    const scene = host?.querySelector<SVGSVGElement>("[data-puzzle-scene]");
    const replay = host?.querySelector<HTMLButtonElement>("[data-puzzle-replay]");
    if (!host || !scene || !replay) return;
    return attachPlayer(host, scene, replay);
  }, []);

  return (
    <div className="source aqp" id="aqliro-puzzle" ref={root} data-state="complete">
      {children}
    </div>
  );
}

function attachPlayer(host: HTMLElement, scene: SVGSVGElement, replay: HTMLButtonElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let observer: IntersectionObserver | undefined;
  let docking: number | undefined;
  let complete: number | undefined;

  function stop() {
    observer?.disconnect();
    observer = undefined;
    window.clearTimeout(docking);
    window.clearTimeout(complete);
    host.classList.remove("aqp-play");
    host.dataset.state = "complete";
  }

  function play() {
    stop();
    if (reduced.matches) return;
    // Flush the previous animation so even a second click mid-flight starts from zero.
    void host.offsetWidth;
    host.dataset.state = "assembling";
    host.classList.add("aqp-play");
    docking = window.setTimeout(() => {
      host.dataset.state = "docking";
    }, 2460);
    complete = window.setTimeout(stop, 4400);
  }

  function connect() {
    stop();
    replay.hidden = reduced.matches;
    if (reduced.matches) return;
    if (!("IntersectionObserver" in window)) return play();
    host.dataset.state = "waiting";
    observer = new IntersectionObserver(
      (entries, source) => {
        if (
          source === observer &&
          entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.34)
        )
          play();
      },
      { threshold: 0.34 },
    );
    observer.observe(scene);
  }

  replay.addEventListener("click", play);
  reduced.addEventListener("change", connect);
  connect();
  return () => {
    replay.removeEventListener("click", play);
    reduced.removeEventListener("change", connect);
    stop();
  };
}
