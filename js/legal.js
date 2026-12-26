// ======================================
// NovaSoft - Legal Page
// ======================================

// 1. Legal Tabs
const legalTabs = document.querySelectorAll(".legal-tab");
const legalContents = document.querySelectorAll(".legal-content");

function activateLegalTab(selectedTab, moveFocus = false) {
  legalTabs.forEach(item => {
    const isActive = item.dataset.tab === selectedTab;

    item.classList.toggle("active", isActive);
    item.setAttribute("aria-selected", String(isActive));
    item.setAttribute("tabindex", isActive ? "0" : "-1");
  });

  legalContents.forEach(content => {
    content.classList.toggle("active", content.id === selectedTab);
  });

  if (moveFocus) {
    document
      .querySelector(`[data-tab="${selectedTab}"]`)
      .focus();
  }
}

legalTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    activateLegalTab(tab.dataset.tab);
    window.location.hash = tab.dataset.tab;
  });

  tab.addEventListener("keydown", event => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % legalTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + legalTabs.length) % legalTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = legalTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    const nextTab = legalTabs[nextIndex];

    activateLegalTab(nextTab.dataset.tab, true);
    window.location.hash = nextTab.dataset.tab;
  });
});

const initialTab = window.location.hash.replace("#", "");

activateLegalTab(
  initialTab === "terms" ? "terms" : "privacy"
);
// 2. Theme Toggle

const themeToggle = document.getElementById("theme-toggle");

let currentTheme =
  localStorage.getItem("novasoft-theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);

  themeToggle.textContent = currentTheme === "dark" ? "☀" : "☾";
}

applyTheme();

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  localStorage.setItem("novasoft-theme", currentTheme);

  applyTheme();
});

console.log("[legal] JavaScript loaded");

// 3. Language Toggle
const languageToggle = document.getElementById("language-toggle");

let currentLegalLanguage = localStorage.getItem("novasoft-language") || "en";

const legalTranslations = {
  en: {
    home: "Home",
    store: "Store",
    legal: "Legal",
    eyebrow: "NOVASOFT INFORMATION",
    title: "Legal Center",
    intro: "Learn about our privacy policy and terms of use.",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    footer: "Building a smarter digital future.",
    privacyTitle: "Privacy Policy",
    privacyText: "At NovaSoft, we respect your privacy and are committed to protecting your personal information.",
    collectionTitle: "Information Collection",
    collectionText: "This website may collect basic information that helps improve the user experience. We do not request sensitive personal data.",
    useTitle: "How We Use Information",
    useText: "Information may be used to improve website functionality, respond to inquiries, and provide a better browsing experience.",
    protectionTitle: "Data Protection",
    protectionText: "We take reasonable steps to protect information and maintain a safe browsing experience.",
    termsTitle: "Terms and Conditions",
    termsText: "By using the NovaSoft website, you agree to follow these terms and conditions.",
    websiteTitle: "Website Use",
    websiteText: "Users agree to use this website responsibly and not engage in activities that may harm the website or its visitors.",
    productTitle: "Product Information",
    productText: "Product information is provided for demonstration purposes. Availability and details may change.",
    propertyTitle: "Intellectual Property",
    propertyText: "Website content and design belong to NovaSoft unless otherwise stated.",
    updatesTitle: "Updates",
    updatesText: "NovaSoft may update these terms when necessary.",
    rights: "All rights reserved."
  },
  ar: {
    home: "الرئيسية",
    store: "المتجر",
    legal: "القانونية",
    eyebrow: "معلومات نوفاسوفت",
    title: "المركز القانوني",
    intro: "تعرّفي على سياسة الخصوصية وشروط الاستخدام.",
    privacy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    footer: "نبني مستقبلًا رقميًا أكثر ذكاءً.",
    privacyTitle: "سياسة الخصوصية",
    privacyText: "في نوفاسوفت، نحترم خصوصيتك ونلتزم بحماية معلوماتك الشخصية.",
    collectionTitle: "جمع المعلومات",
    collectionText: "قد يجمع هذا الموقع معلومات أساسية تساعد على تحسين تجربة المستخدم. ولا نطلب بيانات شخصية حساسة.",
    useTitle: "كيفية استخدام المعلومات",
    useText: "قد تُستخدم المعلومات لتحسين وظائف الموقع والرد على الاستفسارات وتوفير تجربة تصفح أفضل.",
    protectionTitle: "حماية البيانات",
    protectionText: "نتخذ خطوات معقولة لحماية المعلومات والحفاظ على تجربة تصفح آمنة.",
    termsTitle: "الشروط والأحكام",
    termsText: "باستخدام موقع نوفاسوفت، فإنك توافقين على الالتزام بهذه الشروط والأحكام.",
    websiteTitle: "استخدام الموقع",
    websiteText: "يوافق المستخدمون على استخدام الموقع بمسؤولية وعدم القيام بأنشطة قد تضر بالموقع أو زواره.",
    productTitle: "معلومات المنتجات",
    productText: "تُعرض معلومات المنتجات لأغراض توضيحية، وقد تتغير التفاصيل ومدى التوفر.",
    propertyTitle: "الملكية الفكرية",
    propertyText: "تعود ملكية محتوى الموقع وتصميمه إلى نوفاسوفت ما لم يُذكر خلاف ذلك.",
    updatesTitle: "التحديثات",
    updatesText: "قد تقوم نوفاسوفت بتحديث هذه الشروط عند الحاجة.",
    rights: "جميع الحقوق محفوظة."
  }
};
function updateLegalLanguage() {
  const t = legalTranslations[currentLegalLanguage];

  document.documentElement.lang = currentLegalLanguage;
  document.documentElement.dir = currentLegalLanguage === "ar" ? "rtl" : "ltr";

  document.querySelector(".nav-links a[href='index.html']").textContent = t.home;
  document.querySelector(".nav-links a[href='store.html']").textContent = t.store;
  document.querySelector(".nav-links a[href='legal.html']").textContent = t.legal;

  document.querySelector(".eyebrow").textContent = t.eyebrow;
  document.querySelector(".store-hero h1").textContent = t.title;
  document.querySelector(".store-hero > p:last-child").textContent = t.intro;

  document.querySelector("[data-tab='privacy']").textContent = t.privacy;
  document.querySelector("[data-tab='terms']").textContent = t.terms;

  const contents = document.querySelectorAll(".legal-content");
  const privacy = contents[0];
  const terms = contents[1];

  privacy.querySelector("h2").textContent = t.privacyTitle;
  privacy.querySelectorAll("h3")[0].textContent = t.collectionTitle;
  privacy.querySelectorAll("h3")[1].textContent = t.useTitle;
  privacy.querySelectorAll("h3")[2].textContent = t.protectionTitle;
  privacy.querySelectorAll("p")[0].textContent = t.privacyText;
  privacy.querySelectorAll("p")[1].textContent = t.collectionText;
  privacy.querySelectorAll("p")[2].textContent = t.useText;
  privacy.querySelectorAll("p")[3].textContent = t.protectionText;

  terms.querySelector("h2").textContent = t.termsTitle;
  terms.querySelectorAll("h3")[0].textContent = t.websiteTitle;
  terms.querySelectorAll("h3")[1].textContent = t.productTitle;
  terms.querySelectorAll("h3")[2].textContent = t.propertyTitle;
  terms.querySelectorAll("h3")[3].textContent = t.updatesTitle;
  terms.querySelectorAll("p")[0].textContent = t.termsText;
  terms.querySelectorAll("p")[1].textContent = t.websiteText;
  terms.querySelectorAll("p")[2].textContent = t.productText;
  terms.querySelectorAll("p")[3].textContent = t.propertyText;
  terms.querySelectorAll("p")[4].textContent = t.updatesText;

  document.querySelector(".footer-content > p").textContent = t.footer;
  const footerLinks = document.querySelectorAll(".footer-links a");

footerLinks[0].textContent = currentLegalLanguage === "en" ? "Home" : "الرئيسية";
footerLinks[1].textContent = currentLegalLanguage === "en" ? "Store" : "المتجر";
footerLinks[2].textContent = currentLegalLanguage === "en" ? "Privacy Policy" : "سياسة الخصوصية";
footerLinks[3].textContent = currentLegalLanguage === "en" ? "Terms and Conditions" : "الشروط والأحكام";
  document.querySelector(".copyright").textContent =
    `© 2026 NovaSoft. ${t.rights}`;

  languageToggle.textContent = currentLegalLanguage === "en" ? "AR" : "EN";
}

languageToggle.addEventListener("click", () => {
  currentLegalLanguage = currentLegalLanguage === "en" ? "ar" : "en";

  localStorage.setItem("novasoft-language", currentLegalLanguage);

  updateLegalLanguage();
});
updateLegalLanguage();
