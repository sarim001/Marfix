/* Marfix Site - premium interactions (no frameworks) */
(function () {
  "use strict";

  const PHONE_E164_NO_PLUS = "971501622906";
  const WA_BASE = `https://wa.me/${PHONE_E164_NO_PLUS}`;
  const LANG_KEY = "marfix_lang_v1";

  const I18N = {
    en: {
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.projects": "Projects",
      "nav.about": "About",
      "nav.contact": "Contact",

      "lang.mode": "English / Arabic",

      "hero.title": "Premium Interior Design & Technical Services in Dubai",
      "hero.subtitle": "Crafted for elegance, engineered for flawless execution.",
      "hero.cta": "Free Consultation",
      "hero.cta2": "Explore Services",

      "home.services.kicker": "Interior Design • Renovation • Fit-Out",
      "home.services.title": "Services designed around your space",
      "home.projects.title": "Featured projects",
      "home.why.title": "Why choose Marfix",
      "home.why.p1": "Premium aesthetics with practical engineering.",
      "home.why.p2": "On-time delivery and clean site practices.",
      "home.why.p3": "Transparent scope, schedules, and budgeting.",
      "home.why.p4": "One trusted partner from concept to completion.",

      "cta.title": "Ready for a luxury transformation?",
      "cta.subtitle": "Tell us what you need. We will respond quickly with a tailored plan.",
      "cta.cta": "Start a conversation on WhatsApp",

      "about.title": "A refined approach to interiors",
      "about.vision": "Vision",
      "about.mission": "Mission",
      "about.trust.title": "Built on trust and craftsmanship",

      "services.title": "Our services",
      "projects.title": "Projects gallery",
      "contact.title": "Contact Marfix",
      "contact.form.title": "Request a WhatsApp consultation",

      "contact.phone": "Phone",
      "contact.email": "Email",
      "contact.name": "Your name",
      "contact.type": "Project type",
      "contact.message": "Brief message",
      "contact.send": "Send request",
      "contact.note": "We usually reply within a short time during working hours.",

      "filter.all": "All",
      "filter.interior": "Interior Design",
      "filter.renovation": "Renovation",
      "filter.fitorfit": "Fit-Out",
      "filter.technical": "Technical Services",
    },
    ar: {
      "nav.home": "الرئيسية",
      "nav.services": "الخدمات",
      "nav.projects": "المشاريع",
      "nav.about": "من نحن",
      "nav.contact": "تواصل معنا",

      "lang.mode": "الإنجليزية / العربية",

      "hero.title": "تصميم داخلي وخدمات تقنية مميزة في دبي",
      "hero.subtitle": "أناقة في الشكل، ودقة في التنفيذ.",
      "hero.cta": "استشارة مجانية",
      "hero.cta2": "استكشف الخدمات",

      "home.services.kicker": "تصميم داخلي • تجديد • تنفيذ",
      "home.services.title": "خدمات مصممة بعناية لفضاءك",
      "home.projects.title": "مشاريع مختارة",
      "home.why.title": "لماذا ماركس؟",
      "home.why.p1": "جمال فخم مع هندسة عملية.",
      "home.why.p2": "التزام بالمواعيد ونظافة في الموقع.",
      "home.why.p3": "وضوح في النطاق والجدول والميزانية.",
      "home.why.p4": "شريك واحد موثوق من الفكرة حتى التسليم.",

      "cta.title": "هل أنت جاهز للتحوّل الفاخر؟",
      "cta.subtitle": "أخبرنا بما تحتاجه وسنعود لك بسرعة بخطة مناسبة.",
      "cta.cta": "ابدأ المحادثة عبر واتساب",

      "about.title": "منهج راقٍ لتصميم المساحات",
      "about.vision": "الرؤية",
      "about.mission": "الرسالة",
      "about.trust.title": "مبني على الثقة والحرفية",

      "services.title": "خدماتنا",
      "projects.title": "معرض المشاريع",
      "contact.title": "تواصل مع ماركس",
      "contact.form.title": "اطلب استشارة عبر واتساب",

      "contact.phone": "الهاتف",
      "contact.email": "البريد الإلكتروني",
      "contact.name": "اسمك",
      "contact.type": "نوع المشروع",
      "contact.message": "رسالة مختصرة",
      "contact.send": "إرسال الطلب",
      "contact.note": "نرد عادةً خلال وقت قصير أثناء ساعات العمل.",

      "filter.all": "الكل",
      "filter.interior": "تصميم داخلي",
      "filter.renovation": "تجديد",
      "filter.fitorfit": "تنفيذ وتجهيز",
      "filter.technical": "خدمات تقنية",
    },
  };

  function setLang(lang) {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", dir);
    localStorage.setItem(LANG_KEY, lang);

    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n-key]").forEach((el) => {
      const key = el.getAttribute("data-i18n-key");
      if (dict[key]) el.textContent = dict[key];
    });

    // Update WhatsApp links with localized text.
    document
      .querySelectorAll("[data-wa-text-en][data-wa-text-ar]")
      .forEach((a) => {
        const text = lang === "ar" ? a.getAttribute("data-wa-text-ar") : a.getAttribute("data-wa-text-en");
        if (text) a.setAttribute("href", `${WA_BASE}?text=${encodeURIComponent(text)}`);
      });
  }

  function initLang() {
    const saved = localStorage.getItem(LANG_KEY);
    const defaultLang = saved === "ar" || saved === "en" ? saved : "en";
    setLang(defaultLang);

    const langBtns = document.querySelectorAll("[data-lang-btn]");
    langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang-btn");
        setLang(next);
        langBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    // Set initial active state.
    const current = document.documentElement.getAttribute("lang") || "en";
    langBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-lang-btn") === current));
  }

  function initRevealOnScroll() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.16 }
    );

    els.forEach((el) => io.observe(el));
  }

  function initParallaxHero() {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const bg = document.querySelector(".hero__bg");
    if (!bg) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        // Subtle movement only.
        const offset = Math.max(-30, Math.min(30, y * 0.06));
        bg.style.transform = `translate3d(0,${offset}px,0) scale(1.05)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const panel = document.querySelector("[data-nav-panel]");
    if (!toggle || !panel) return;

    const setOpen = (open) => {
      panel.setAttribute("data-open", open ? "true" : "false");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    toggle.addEventListener("click", () => {
      const open = panel.getAttribute("data-open") !== "true";
      setOpen(open);
    });

    // Close on navigation click
    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
  }

  function initProjectsFilter() {
    const chips = Array.from(document.querySelectorAll("[data-filter-chip]"));
    const items = Array.from(document.querySelectorAll("[data-project-item]"));
    if (!chips.length || !items.length) return;

    const showByCategory = (cat) => {
      items.forEach((item) => {
        const itemCat = item.getAttribute("data-project-category");
        const isMatch = cat === "all" || itemCat === cat;
        item.classList.toggle("is-hidden", !isMatch);
      });
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const cat = chip.getAttribute("data-filter-chip");
        chips.forEach((c) => c.classList.toggle("is-active", c === chip));
        showByCategory(cat);
      });
    });
  }

  function initWhatsAppServiceCtas() {
    const anchors = Array.from(document.querySelectorAll("[data-wa-service]"));
    anchors.forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const service = a.getAttribute("data-wa-service") || "interior services";
        const lang = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
        const textEn = `Hi I would like to connect regarding ${service} services in Dubai`;
        const textAr = `مرحباً، أود التواصل بخصوص ${service} في دبي`;
        const text = lang === "ar" ? textAr : textEn;
        window.location.href = `${WA_BASE}?text=${encodeURIComponent(text)}`;
      });
    });
  }

  function initContactFormWhatsApp() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;

    const projectType = form.querySelector("[name='projectType']");
    const name = form.querySelector("[name='name']");
    const message = form.querySelector("[name='message']");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (name && name.value ? name.value.trim() : "");
      const msgVal = (message && message.value ? message.value.trim() : "");
      const typeVal = projectType ? projectType.value : "";

      if (!nameVal || !msgVal) {
        // Minimal UX: focus the first missing input.
        if (!nameVal && name) name.focus();
        else if (message) message.focus();
        return;
      }

      const lang = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
      const msgEn = `Hi I would like a WhatsApp consultation. Name: ${nameVal}. Type: ${typeVal}. Message: ${msgVal}`;
      const msgAr = `مرحباً، أود استشارة عبر واتساب. الاسم: ${nameVal}. النوع: ${typeVal}. الرسالة: ${msgVal}`;
      const text = lang === "ar" ? msgAr : msgEn;
      window.location.href = `${WA_BASE}?text=${encodeURIComponent(text)}`;
    });
  }

  function initInlineWhatsAppLinks() {
    // Ensure any link with localized WhatsApp text gets the right href at runtime.
    const lang = document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
    document
      .querySelectorAll("[data-wa-text-en][data-wa-text-ar]")
      .forEach((a) => {
        const text = lang === "ar" ? a.getAttribute("data-wa-text-ar") : a.getAttribute("data-wa-text-en");
        if (text) a.setAttribute("href", `${WA_BASE}?text=${encodeURIComponent(text)}`);
      });
  }

  function init() {
    initLang();
    initRevealOnScroll();
    initParallaxHero();
    initMobileNav();
    initProjectsFilter();
    initWhatsAppServiceCtas();
    initInlineWhatsAppLinks();
    initContactFormWhatsApp();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();