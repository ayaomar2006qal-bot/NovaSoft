// ======================================
// NovaSoft - Legal Page
// ======================================

// 1. Legal Tabs
const legalTabs = document.querySelectorAll(".legal-tab");
const legalContents = document.querySelectorAll(".legal-content");

legalTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const selectedTab = tab.dataset.tab;

    legalTabs.forEach(item => {
      item.classList.remove("active");
    });

    legalContents.forEach(content => {
      content.classList.remove("active");
    });

    tab.classList.add("active");

    document.getElementById(selectedTab).classList.add("active");
  });
});

// 2. Theme Toggle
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

console.log("[legal] JavaScript loaded");
