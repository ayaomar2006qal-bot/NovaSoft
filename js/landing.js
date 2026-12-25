// ======================================
// NovaSoft - Landing Page
// ======================================

// 1. Header scroll effect

const header = document.getElementById("site-header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});

// 2. Reveal animations

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// 3. Language toggle

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = localStorage.getItem("novasoft-language") || "en";

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ar]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageToggle.textContent = currentLanguage === "en" ? "AR" : "EN";
}

applyLanguage();

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";

  localStorage.setItem("novasoft-language", currentLanguage);

  applyLanguage();
});

// 4. Theme toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark =
    document.documentElement.getAttribute("data-theme") !== "dark";

  document.documentElement.setAttribute(
    "data-theme",
    isDark ? "dark" : "light"
  );

  themeToggle.textContent = isDark ? "☀" : "☾";
});

console.log("[landing] JavaScript loaded");
