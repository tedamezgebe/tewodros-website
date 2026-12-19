"use strict";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* 1. Dynamic greeting by time of day */
const h = new Date().getHours();
$("#greeting").textContent = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";

/* 2. Dark/light theme saved in localStorage */
const root = document.documentElement, themeBtn = $("#themeBtn");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "Light mode" : "Dark mode";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

/* 3. Mobile menu */
const nav = $("#nav"), menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
}));

/* 4. Animated skill bars */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { $$("i", e.target).forEach(b => b.style.width = b.dataset.level + "%"); io.unobserve(e.target); }
}), { threshold: 0.3 });
io.observe($("#skills"));

/* 5. Project filter */
$$(".chip").forEach(chip => chip.addEventListener("click", () => {
  $$(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  $$(".card").forEach(card => {
    card.hidden = chip.dataset.filter !== "all" && card.dataset.category !== chip.dataset.filter;
  });
}));

/* 6. Project details modal */
const details = {
  p1: ["Portfolio Website", "Responsive personal site using semantic HTML5, CSS3 and JavaScript. Features: theme switch, project filter, form validation."],
  p2: ["SelamHospitalDB Security", "Group project: secured a SQL Server database using logins, users, roles and permissions, with seven T-SQL scripts."],
  p3: ["Project Three", "Describe the problem, your tools, and what you learned."]
};
const modal = $("#modal");
$$("[data-modal]").forEach(b => b.addEventListener("click", () => {
  const [t, d] = details[b.dataset.modal];
  $("#modalTitle").textContent = t; $("#modalBody").textContent = d;
  modal.showModal();
}));
$("#modalClose").addEventListener("click", () => modal.close());

/* 7. Contact form validation */
const form = $("#contactForm");
const rules = {
  name: v => v.trim().length >= 2 || "Enter your name (at least 2 characters).",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email, like name@example.com.",
  phone: v => v === "" || /^[0-9+ ]{9,15}$/.test(v) || "Use 9 to 15 digits, spaces or +.",
  message: v => v.trim().length >= 10 || "Write at least 10 characters."
};
function check(field) {
  const r = rules[field.name](field.value), err = $("#" + field.name + "Err");
  err.textContent = r === true ? "" : r;
  field.classList.toggle("invalid", r !== true);
  return r === true;
}
$$("input, textarea", form).forEach(f => f.addEventListener("blur", () => check(f)));
form.addEventListener("submit", e => {
  e.preventDefault();
  const ok = $$("input, textarea", form).map(check).every(Boolean);
  const status = $("#formStatus");
  if (ok) { status.textContent = "Thanks! Your message is ready to send."; form.reset(); }
  else { status.textContent = ""; $(".invalid", form).focus(); }
});
