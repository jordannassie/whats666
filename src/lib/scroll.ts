export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToId(id: string) {
  window.dispatchEvent(new CustomEvent("whats666:open", { detail: id }));
  const scroll = () => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };
  requestAnimationFrame(() => requestAnimationFrame(scroll));
}
