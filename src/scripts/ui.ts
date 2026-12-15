// Header: gold over the first screen, white once it has scrolled away. Mobile call bar appears after the first screen.
// Mobile menu (<details>) closes on link click. Surgeon tabs (mobile only; both panels are visible without JS).
const header = document.getElementById("header");
const bar = document.getElementById("mobile-bar");
const hero = document.getElementById("hero");
if (hero && "IntersectionObserver" in window) {
  const h = header ? header.offsetHeight : 0;
  new IntersectionObserver(([entry]) => {
    const away = !entry.isIntersecting;
    header?.classList.toggle("is-solid", away);
    bar?.classList.toggle("is-on", away);
  }, { rootMargin: `-${h}px 0px 0px 0px`, threshold: 0 }).observe(hero);
}

document.querySelectorAll<HTMLDetailsElement>("details.site-header__menu").forEach((d) => {
  d.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { d.open = false; }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary")?.focus(); } });
});

const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[role=tab]"));
const panels = Array.from(document.querySelectorAll<HTMLElement>("[role=tabpanel]"));
function select(tab: HTMLButtonElement, focus = false) {
  tabs.forEach((t) => { const on = t === tab; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
  panels.forEach((p) => p.toggleAttribute("data-active", p.id === tab.getAttribute("aria-controls")));
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => select(t));
  t.addEventListener("keydown", (e) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowLeft") { e.preventDefault(); select(tabs[(i + (k === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length], true); }
  });
});
