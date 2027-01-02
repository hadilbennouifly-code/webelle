const bouton = document.querySelector("#theme");

function mettreAJourBoutonTheme() {
  const estSombre = document.body.classList.contains("sombre");
  const cle = estSombre ? "theme_light" : "theme";
  bouton.textContent = textes[langue][cle];
}

bouton.addEventListener("click", function () {
  document.body.classList.toggle("sombre");
  localStorage.setItem("theme", document.body.classList.contains("sombre") ? "sombre" : "clair");
  mettreAJourBoutonTheme();
});

const textes = {
  fr: {
    nav_home: "Accueil",
    nav_services: "Services",
    nav_prices: "Tarifs",
    nav_portfolio: "Portfolio",
    nav_contact: "Contact",
    cta_contact: "Me contacter",
    cta_prices: "Voir les tarifs",
    chip: "Belle sur le web, fiable pour vos clients",
    lead: "Des sites web qui vous ressemblent. Élégants, adaptés au téléphone, pour les commerces et les indépendants.",
    services_title: "Mes <em>services</em>",
    service_1_title: "Création de sites web sur mesure",
    service_1_desc: "Un site unique, pensé pour votre image.",
    service_2_title: "Optimisation SEO",
    service_2_desc: "Des mots-clés et un contenu qui vous font remonter sur Google.",
    prices_title: "<em>Tarifs</em> clairs",
    price_1_title: "Page unique",
    price_1_desc: "Une page de présentation avec formulaire. 1 semaine.",
    price_2_title: "Site vitrine",
    price_2_desc: "3 à 5 pages, adapté au téléphone, formulaire de contact. 2 à 3 semaines.",
    price_3_title: "SEO de base",
    price_3_desc: "Optimisation d’un site existant. 1 semaine.",
    price_4_title: "Pack Vitrine plus SEO",
    price_4_desc: "Site vitrine de 3 à 5 pages avec SEO de base. 3 semaines.",
    tag: "Populaire",
    portfolio_title: "Mon <em>portfolio</em>",
    soon: "Projet à venir",
    contact_title: "Parlons de <em>votre projet.</em>",
    contact_desc: "Dites-moi ce dont vous avez besoin, je vous réponds avec un devis.",
    contact_instagram: "Suivez-nous sur Instagram",
    form_name: "Votre nom",
    form_email: "Votre e-mail",
    form_service: "Service souhaité",
    form_message: "Votre message",
    form_quote: "Je souhaite un devis",
    form_submit: "Envoyer",
    footer: "© 2026 Webelle, tous droits réservés",
    theme: "Mode sombre",
    theme_light: "Mode clair",
  },
  en: {
    nav_home: "Home",
    nav_services: "Services",
    nav_prices: "Pricing",
    nav_portfolio: "Portfolio",
    nav_contact: "Contact",
    cta_contact: "Contact me",
    cta_prices: "See pricing",
    chip: "Beautiful on the web, reliable for your clients",
    lead: "Websites that look like you. Elegant, mobile-friendly, for shops and freelancers.",
    services_title: "My <em>services</em>",
    service_1_title: "Custom website creation",
    service_1_desc: "A unique website designed around your brand.",
    service_2_title: "SEO optimization",
    service_2_desc: "Keywords and content that help you rank higher on Google.",
    prices_title: "Transparent <em>pricing</em>",
    price_1_title: "Single page",
    price_1_desc: "A presentation page with a contact form. 1 week.",
    price_2_title: "Business website",
    price_2_desc: "3 to 5 pages, mobile-friendly, with a contact form. 2 to 3 weeks.",
    price_3_title: "Basic SEO",
    price_3_desc: "Optimization of an existing website. 1 week.",
    price_4_title: "Website + SEO package",
    price_4_desc: "A 3-to-5-page business website with basic SEO. 3 weeks.",
    tag: "Popular",
    portfolio_title: "My <em>portfolio</em>",
    soon: "Coming soon",
    contact_title: "Let's discuss <em>your project.</em>",
    contact_desc: "Tell me what you need, and I'll get back to you with a quote.",
    contact_instagram: "Follow us on Instagram",
    form_name: "Your name",
    form_email: "Your email",
    form_service: "Service required",
    form_message: "Your message",
    form_quote: "I'd like a quote",
    form_submit: "Send",
    footer: "© 2026 Webelle, all rights reserved",
    theme: "Dark mode",
    theme_light: "Light mode",
  },
  ar: {
    nav_home: "الرئيسية",
    nav_services: "الخدمات",
    nav_prices: "الأسعار",
    nav_portfolio: "الأعمال",
    nav_contact: "اتصل بي",
    cta_contact: "تواصل معي",
    cta_prices: "شاهد الأسعار",
    chip: "جميلة على الويب، موثوقة لعملائك",
    lead: "مواقع إلكترونية تشبهك. أنيقة ومتوافقة مع الهاتف، للمحلات والعاملين لحسابهم الخاص.",
    services_title: "<em>خدماتي</em>",
    service_1_title: "إنشاء مواقع إلكترونية حسب الطلب",
    service_1_desc: "موقع فريد مصمم ليعكس هوية مشروعك.",
    service_2_title: "تحسين محركات البحث",
    service_2_desc: "كلمات مفتاحية ومحتوى يساعدان موقعك على الظهور في نتائج Google.",
    prices_title: "<em>أسعار</em> واضحة",
    price_1_title: "صفحة واحدة",
    price_1_desc: "صفحة تعريفية مع نموذج اتصال. أسبوع واحد.",
    price_2_title: "موقع تعريفي",
    price_2_desc: "من 3 إلى 5 صفحات، متوافق مع الهاتف، مع نموذج اتصال. من أسبوعين إلى ثلاثة.",
    price_3_title: "تحسين SEO أساسي",
    price_3_desc: "تحسين موقع إلكتروني موجود. أسبوع واحد.",
    price_4_title: "باقة الموقع وتحسين SEO",
    price_4_desc: "موقع تعريفي من 3 إلى 5 صفحات مع تحسين SEO أساسي. ثلاثة أسابيع.",
    tag: "الأكثر طلبًا",
    portfolio_title: "<em>أعمالي</em>",
    soon: "مشروع قادم",
    contact_title: "لنتحدث عن <em>مشروعك.</em>",
    contact_desc: "أخبرني بما تحتاجه وسأرسل لك عرض السعر المناسب.",
    contact_instagram: "تابعونا على إنستغرام",
    form_name: "اسمك",
    form_email: "بريدك الإلكتروني",
    form_service: "الخدمة المطلوبة",
    form_message: "رسالتك",
    form_quote: "أرغب في الحصول على عرض سعر",
    form_submit: "إرسال",
    footer: "جميع الحقوق محفوظة لـ Webelle © 2026",
    theme: "الوضع الداكن",
    theme_light: "الوضع الفاتح",
  }
};

let langue = localStorage.getItem("langue") || "fr";
if (!textes[langue]) {
  langue = "fr";
}
function appliquer(code) {
  langue = code;
  localStorage.setItem("langue", code);
  document.documentElement.lang = code;
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const cle = el.getAttribute("data-i18n");
    if (textes[code][cle] !== undefined) {
      el.innerHTML = textes[code][cle];
    } else {
      console.warn("Traduction manquante :", cle, code);
    }
  });

  mettreAJourBoutonTheme();
}

document.querySelectorAll(".lang").forEach(function (b) {
  b.addEventListener("click", function () {
    appliquer(b.getAttribute("data-lang"));
  });
});

if (localStorage.getItem("theme") === "sombre") {
  document.body.classList.add("sombre");
}

appliquer(langue);

document.querySelectorAll(".list .row").forEach((row) => {
  row.addEventListener("click", () => {
    const list = row.closest(".list");
    const wasOn = row.classList.contains("on");

    list.querySelectorAll(".row.on").forEach((r) => r.classList.remove("on"));

    if (!wasOn) {
      row.classList.add("on");
    }
  });
});
