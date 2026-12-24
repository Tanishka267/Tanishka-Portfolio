// Typing animation with a single, reliable timer loop.
const roles = [
  "AI & Machine Learning Enthusiast",
  "Python Developer",
  "Generative AI Explorer",
  "Aspiring Software Engineer"
];

const typingElement = document.getElementById("typing");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  if (!typingElement) return;
  const role = roles[roleIndex];
  typingElement.textContent = role.slice(0, charIndex);

  let delay = deleting ? 42 : 82;
  if (!deleting && charIndex < role.length) {
    charIndex++;
  } else if (!deleting && charIndex === role.length) {
    deleting = true;
    delay = 1350;
  } else if (deleting && charIndex > 0) {
    charIndex--;
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }
  window.setTimeout(typeRole, delay);
}
typeRole();

// Theme toggle. Preference is saved locally in the visitor's browser.
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("tanishka-theme");
if (savedTheme === "light") document.body.classList.add("light-mode");

function updateThemeButton() {
  if (!themeToggle) return;
  const light = document.body.classList.contains("light-mode");
  themeToggle.textContent = light ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  localStorage.setItem("tanishka-theme", document.body.classList.contains("light-mode") ? "light" : "dark");
  updateThemeButton();
});

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.textContent = "☰";
  });
});

// Reveal content as it enters the viewport; show everything if unsupported.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const activeId = entry.target.id;
    navLinks?.querySelectorAll("a").forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  });
}, { rootMargin: "-25% 0px -65% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Current year in footer.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
