const toggleButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const countdownElements = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
  summary: document.querySelector("#countdown-summary"),
  target: document.querySelector("#countdown-target"),
  nextYear: document.querySelector("#next-birthday-year"),
  age: document.querySelector("#birthday-age"),
};

function getNextBirthday(baseDate = new Date()) {
  const currentYear = baseDate.getFullYear();
  const candidate = new Date(currentYear, 0, 28, 0, 0, 0);

  if (baseDate > candidate) {
    return new Date(currentYear + 1, 0, 28, 0, 0, 0);
  }

  return candidate;
}

function formatTargetDate(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const nextBirthday = getNextBirthday(now);
  const difference = nextBirthday - now;
  const birthYear = 1998;
  const age = nextBirthday.getFullYear() - birthYear;

  const totalSeconds = Math.max(0, Math.floor(difference / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownElements.days.textContent = pad(days);
  countdownElements.hours.textContent = pad(hours);
  countdownElements.minutes.textContent = pad(minutes);
  countdownElements.seconds.textContent = pad(seconds);
  countdownElements.summary.textContent = `Contagem para ${formatTargetDate(nextBirthday)}.`;
  countdownElements.target.textContent = formatTargetDate(nextBirthday);
  countdownElements.nextYear.textContent = nextBirthday.getFullYear();
  countdownElements.age.textContent = `${age} anos`;
}

function closeMenu() {
  document.body.classList.remove("nav-open");
  toggleButton.setAttribute("aria-expanded", "false");
  toggleButton.setAttribute("aria-label", "Abrir menu");
}

function toggleMenu() {
  const isOpen = document.body.classList.toggle("nav-open");
  toggleButton.setAttribute("aria-expanded", String(isOpen));
  toggleButton.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu",
  );
}

if (toggleButton) {
  toggleButton.addEventListener("click", toggleMenu);
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 920) {
    closeMenu();
  }
});

updateCountdown();
setInterval(updateCountdown, 1000);
