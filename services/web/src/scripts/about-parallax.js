/**
 * D-29: GSAP ScrollTrigger parallax on /about/ only.
 * Reduced motion → no triggers (matchMedia reverts them).
 * No-JS HTML stays complete without this file.
 */
export async function bootAboutParallax() {
  try {
    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]);
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      document.querySelectorAll("[data-speed]").forEach((el) => {
        const speed = Number(el.getAttribute("data-speed") || "1");
        if (speed === 1) return;

        gsap.to(el, {
          y: (1 - speed) * 120,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("[data-scene]") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });
  } catch (err) {
    console.warn("About parallax unavailable; static page is complete.", err);
  }
}

if (typeof document !== "undefined") {
  bootAboutParallax();
}
