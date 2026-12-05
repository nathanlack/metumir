const toggle = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const languageButtons = document.querySelectorAll("[data-lang-switch]");

if (toggle && mobileMenu) {
  toggle.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function setLanguage(language) {
  const lang = language === "tr" ? "tr" : "en";
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-en]").forEach((node) => {
    const text = node.dataset[lang];
    if (text !== undefined) node.innerHTML = text;
  });

  document.querySelectorAll("[data-placeholder-en]").forEach((node) => {
    const key = lang === "tr" ? "placeholderTr" : "placeholderEn";
    node.setAttribute("placeholder", node.dataset[key]);
  });

  if (document.body.dataset[`title${lang === "tr" ? "Tr" : "En"}`]) {
    document.title = document.body.dataset[`title${lang === "tr" ? "Tr" : "En"}`];
  }

  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.langSwitch === lang);
  });

  localStorage.setItem("metumir-remake-lang", lang);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langSwitch));
});

setLanguage(localStorage.getItem("metumir-remake-lang") || "en");
