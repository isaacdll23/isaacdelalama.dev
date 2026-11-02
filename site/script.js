"use strict";
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

// The index remains ordinary anchor navigation without JavaScript.
const indexLinks = [...document.querySelectorAll('.contents > a[href^="#"]')];
const sections = indexLinks
  .map((link) => document.querySelector(link.hash))
  .filter(Boolean);
if ("IntersectionObserver" in window) {
  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const current = sections.find((section) => visible.has(section));
      for (const link of indexLinks) {
        if (current && link.hash === `#${current.id}`)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    },
    { rootMargin: "-8% 0px -35% 0px" },
  );
  sections.forEach((section) => observer.observe(section));
}
