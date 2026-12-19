// ============ MOBILE MENU ============
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ============ DARK MODE (remembered between visits) ============
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeToggle.addEventListener("click", () =>
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark")
);

// ============ ACTIVE LINK ON SCROLL ============
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));

  // back-to-top button
  document.getElementById("toTop").classList.toggle("show", window.scrollY > 400);
});

document.getElementById("toTop").addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

// ============ SCROLL REVEAL ANIMATION ============
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ============ COUNTER ANIMATION ============
const counters = document.querySelectorAll(".count");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(timer); }
      el.textContent = n;
    }, 20);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });

counters.forEach(c => counterObserver.observe(c));

// ============ FORM VALIDATION ============
const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("formStatus");

function showError(input, message) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", !!message);
  field.querySelector(".error").textContent = message;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusMsg.textContent = "";

  const name = form.name;
  const email = form.email;
  const message = form.message;
  let valid = true;

  if (name.value.trim().length < 2) { showError(name, "Please enter your name."); valid = false; }
  else showError(name, "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { showError(email, "Enter a valid email address."); valid = false; }
  else showError(email, "");

  if (message.value.trim().length < 10) { showError(message, "Message must be at least 10 characters."); valid = false; }
  else showError(message, "");

  if (valid) {
    // Demo only: connect to a backend or a service like Formspree to really send it.
    statusMsg.textContent = "Thanks! Your message has been sent (demo).";
    form.reset();
  }
});

// ============ FOOTER YEAR ============
document.getElementById("year").textContent = new Date().getFullYear();