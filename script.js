const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
const languageToggle = document.querySelector("[data-lang-toggle]");
const languageLabel = document.querySelector("[data-lang-label]");

document.documentElement.classList.add("js");

const translations = {
  ar: {
    dir: "rtl",
    htmlLang: "ar",
    toggle: "English",
    brandName: "Ghada IT",
    brandTagline: "حلول تقنية ذكية",
    navServices: "الخدمات",
    navWhy: "لماذا Ghada IT",
    navContact: "تواصل",
    heroEyebrow: "استوديو رقمي فاخر",
    heroTitle: "نحوّل أفكارك إلى تجربة رقمية احترافية",
    heroText: "تصميم واجهات ومتاجر وصفحات احترافية تساعد مشروعك يظهر بشكل عصري وحديث.",
    startProject: "ابدأ مشروعك",
    metricOneLabel: "ذكاء",
    metricOneText: "حلول أسرع",
    metricTwoLabel: "واجهة",
    metricTwoText: "تجربة أنظف",
    servicesEyebrow: "الخدمات",
    servicesTitle: "حلول رقمية تمنح مشروعك واجهة تليق بطموحه",
    servicesText: "نطوّر واجهات متقنة ومتجاوبة تجمع بين الجاذبية البصرية وسهولة الاستخدام لتمنح مشروعك انطباعًا راقيًا من الزيارة الأولى.",
    serviceOne: "تصميم صفحات هبوط احترافية",
    serviceTwo: "تصميم واجهات متاجر إلكترونية",
    serviceThree: "تصميم واجهات مواقع حديثة",
    serviceFour: "تحسين الهوية الرقمية للمشاريع",
    serviceFive: "تصميم تجربة وواجهة مستخدم عصرية",
    serviceSix: "تنظيم وتجهيز واجهات المشاريع",
    serviceSeven: "حلول تقنية باستخدام الذكاء الاصطناعي",
    serviceEight: "تصميم صفحات تسويقية للمشاريع",
    whyEyebrow: "لماذا غادة؟",
    whyTitle: "ليش تختار Ghada IT؟",
    whyOne: "تصميم حديث وفخم",
    whyTwo: "واجهات عصرية ومتجاوبة",
    whyThree: "اهتمام بالتفاصيل والهوية البصرية",
    whyFour: "استخدام أدوات الذكاء الاصطناعي الحديثة",
    whyFive: "تجربة مستخدم احترافية",
    contactEyebrow: "تواصل معي",
    contactTitle: "جاهزين نحول فكرتك إلى مشروع رقمي احترافي.",
    footerName: "Ghada IT",
    footerTagline: "حلول تقنية ذكية",
    copyright: "© 2026 Ghada IT. جميع الحقوق محفوظة.",
  },
  en: {
    dir: "ltr",
    htmlLang: "en",
    toggle: "العربية",
    brandName: "Ghada IT",
    brandTagline: "Smart IT Solutions",
    navServices: "Services",
    navWhy: "Why Us",
    navContact: "Contact",
    heroEyebrow: "Premium Digital Studio",
    heroTitle: "We turn your ideas into a professional digital experience",
    heroText: "Professional interfaces, stores, and pages that help your project look modern, polished, and future-ready.",
    startProject: "Start Your Project",
    metricOneLabel: "AI",
    metricOneText: "Smarter Flow",
    metricTwoLabel: "UI",
    metricTwoText: "Cleaner Experience",
    servicesEyebrow: "Services",
    servicesTitle: "Digital solutions crafted for ambitious projects",
    servicesText: "We craft refined, responsive interfaces that combine visual elegance with effortless usability, giving your project a premium first impression.",
    serviceOne: "Professional landing page design",
    serviceTwo: "E-commerce interface design",
    serviceThree: "Modern website interface design",
    serviceFour: "Digital identity improvement",
    serviceFive: "Modern UI/UX design",
    serviceSix: "Project interface organization and setup",
    serviceSeven: "Technical solutions using AI",
    serviceEight: "Marketing page design for projects",
    whyEyebrow: "Why Ghada IT",
    whyTitle: "Why choose Ghada IT?",
    whyOne: "Modern premium design",
    whyTwo: "Responsive contemporary interfaces",
    whyThree: "Strong attention to details and visual identity",
    whyFour: "Use of modern AI tools",
    whyFive: "Professional user experience",
    contactEyebrow: "Contact",
    contactTitle: "Ready to turn your idea into a professional digital project.",
    footerName: "Ghada IT",
    footerTagline: "Smart IT Solutions",
    copyright: "© 2026 Ghada IT. All rights reserved.",
  },
};

function getSavedLanguage() {
  try {
    return localStorage.getItem("ghada-it-language") || "ar";
  } catch {
    return "ar";
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem("ghada-it-language", language);
  } catch {
    return;
  }
}

let currentLanguage = getSavedLanguage();

function applyLanguage(language) {
  const dictionary = translations[language];
  document.documentElement.lang = dictionary.htmlLang;
  document.documentElement.dir = dictionary.dir;
  if (languageLabel) {
    languageLabel.textContent = dictionary.toggle;
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  saveLanguage(language);
  currentLanguage = language;
}

toggle?.addEventListener("click", () => {
  links?.classList.toggle("is-open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => links?.classList.remove("is-open"));
});

languageToggle?.addEventListener("click", () => {
  applyLanguage(currentLanguage === "ar" ? "en" : "ar");
  links?.classList.remove("is-open");
});

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = link.href;
  });
});

document.querySelectorAll("[data-snapchat-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = link.href;
  });
});

const revealElements = document.querySelectorAll(".reveal");

document.querySelectorAll(".service-grid, .why-list").forEach((group) => {
  group.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 110, 770)}ms`;
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

applyLanguage(currentLanguage);
