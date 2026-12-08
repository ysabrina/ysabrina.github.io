const revealTargets = document.querySelectorAll(
  "section:not(.intro) h2, section:not(.intro) > p, .sabpic, .who-text, .project"
);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else if (entry.boundingClientRect.top > 0) {
        // element is below the screen again (scrolled back up), so fade it out
        entry.target.classList.remove("visible");
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}