// -----------------------------
// Mini site JS (no dependencies)
// -----------------------------

const themeBtn = document.getElementById("themeBtn");
const clockEl = document.getElementById("clock");
const yearEl = document.getElementById("year");
const statusText = document.getElementById("statusText");
const deployHint = document.getElementById("deployHint");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameHelp = document.getElementById("nameHelp");
const emailHelp = document.getElementById("emailHelp");
const messageHelp = document.getElementById("messageHelp");

// ------- Theme handling -------
function getSavedTheme() {
  return localStorage.getItem("theme");
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  const isLight = theme === "light";
  themeBtn.setAttribute("aria-pressed", String(isLight));
  themeBtn.textContent = isLight ? "dark mode" : "light mode";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

// Load saved theme or default
setTheme(getSavedTheme() || "dark");

themeBtn.addEventListener("click", toggleTheme);

// ------- Live clock -------
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  clockEl.textContent = time;
}

updateClock();
setInterval(updateClock, 1000 * 20);

// ------- Footer year -------
yearEl.textContent = String(new Date().getFullYear());

// ------- Small UI interaction -------
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='ping']");
  if (!btn) return;

  statusText.textContent = "clicked ✅";
  deployHint.textContent = "interactive ready";
  setTimeout(() => {
    statusText.textContent = "ready";
  }, 1200);
});

// ------- Form validation (demo only) -------
function isValidEmail(value) {
  // simple email check
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showHelp(el, msg) {
  el.textContent = msg;
}

function clearHelp() {
  showHelp(nameHelp, "");
  showHelp(emailHelp, "");
  showHelp(messageHelp, "");
  formStatus.textContent = "";
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearHelp();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  let ok = true;

  if (name.length < 2) {
    showHelp(nameHelp, "please enter at least 2 characters.");
    ok = false;
  }
  if (!isValidEmail(email)) {
    showHelp(emailHelp, "please enter a valid email.");
    ok = false;
  }
  if (message.length < 8) {
    showHelp(messageHelp, "message must be at least 8 characters.");
    ok = false;
  }

  if (!ok) {
    formStatus.textContent = "please fix the highlighted fields.";
    return;
  }

  // Demo success state (no backend)
  formStatus.textContent = `thanks, ${name}! your message was "sent" (demo). ✅`;
  contactForm.reset();
});
