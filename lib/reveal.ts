let io: IntersectionObserver | null = null;
let wideCount = 0;

function getObserver() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          (e.target as HTMLElement).dataset.in = e.isIntersecting ? "1" : "0";
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -5% 0px" }
    );
  }
  return io;
}

export function observeReveal(el: HTMLElement, from: string = "auto") {
  if (typeof IntersectionObserver === "undefined") {
    el.dataset.in = "1";
    return;
  }

  const vw = window.innerWidth;
  const r = el.getBoundingClientRect();
  const dist = Math.min(64, vw * 0.08);

  let side = from;
  if (side === "auto") {
    if (r.width > vw * 0.6) side = wideCount++ % 2 === 0 ? "left" : "right";
    else side = r.left + r.width / 2 < vw / 2 ? "left" : "right";
  }

  const rx = side === "left" ? -dist : side === "right" ? dist : 0;
  const ry = side === "up" || side === "scale" ? 36 : 22;
  el.style.setProperty("--rx", `${rx}px`);
  el.style.setProperty("--ry", `${ry}px`);

  const obs = getObserver();
  obs.observe(el);

  // safety net: if a card is on screen but never got revealed, show it
  const failsafe = setTimeout(() => {
    const b = el.getBoundingClientRect();
    if (el.dataset.in !== "1" && b.top < window.innerHeight && b.bottom > 0) {
      el.dataset.in = "1";
    }
  }, 1500);

  return () => {
    clearTimeout(failsafe);
    obs.unobserve(el);
  };
}