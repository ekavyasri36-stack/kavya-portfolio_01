const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("primaryNav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Optional profile links: add the real URLs here before publishing.
// Empty values keep the corresponding links hidden, so visitors never hit placeholders.
const profileLinks = {
  github: ""
};

document.querySelectorAll("[data-link]").forEach((link) => {
  const url = profileLinks[link.dataset.link];
  if (url && /^https:\/\/(www\.)?github\.com\//i.test(url)) {
    link.href = url;
    link.hidden = false;
  }
});

// Progressive reveal: content remains visible if JavaScript or IntersectionObserver is unavailable.
if ("IntersectionObserver" in window) {
  const targets = document.querySelectorAll(".section-heading, .about-grid, .skill-card, .project-card, .timeline-item, .cert-card");
  targets.forEach((element) => element.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((element) => observer.observe(element));
}
