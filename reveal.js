// StyleSync - scroll-reveal animations
(() => {
  document.documentElement.classList.add("js");
  const targets = document.querySelectorAll(".section-heading, .feature-card, .step, .upload-container, .occasion-card, .hero-content, .hero-visual");
  targets.forEach((t, i) => { t.classList.add("reveal"); t.style.transitionDelay = `${(i % 4) * 90}ms`; });
  if (!("IntersectionObserver" in window)) { targets.forEach(t => t.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  targets.forEach(t => io.observe(t));
})();
