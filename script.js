const translations = {
  "zh-Hant": {
    navAbout: "關於我",
    navAchievements: "事蹟",
    navContact: "聯絡我",
    eyebrow: "數位產品設計師 / 前端創作者",
    heroName: "Alex Chen",
    heroInterest: "喜歡把品牌敘事、介面體驗與程式細節揉成一個流暢的作品。",
    heroDescription: "我專注於打造兼具美感與商業價值的數位體驗，擅長產品設計、互動開發與跨團隊溝通。",
    heroPrimary: "聯絡我",
    heroSecondary: "更多關於我",
    heroCardLabel: "目前狀態",
    heroCardTitle: "開放合作中",
    heroCardBody: "品牌網站、個人頁面、互動展示與產品原型設計皆可洽談。",
    statOne: "年跨領域設計與開發經驗",
    statTwo: "完成品牌與數位產品專案",
    statThree: "與國際團隊協作的產品發表",
    aboutEyebrow: "關於我",
    aboutTitle: "設計、技術與溝通之間，我喜歡當那個把事情串起來的人。",
    aboutCardTitle: "個人簡介",
    aboutCardBody: "畢業於資訊與設計相關領域，曾在新創團隊、品牌顧問公司與自由接案環境中累積實戰經驗，習慣從使用者需求一路思考到最終落地成果。",
    focusCardTitle: "我在意的事",
    focusOne: "讓複雜資訊變得直覺且可理解",
    focusTwo: "用細膩動態提升故事感與記憶點",
    focusThree: "讓團隊協作流程更清楚、更有效率",
    achievementEyebrow: "事蹟",
    achievementTitle: "一些代表性的經歷與里程碑。",
    achievementOneTitle: "帶領 SaaS 產品改版上線",
    achievementOneBody: "整合研究、設計與前端實作流程，讓註冊轉換率提升 28%。",
    achievementTwoTitle: "受邀於設計社群分享互動敘事",
    achievementTwoBody: "以案例拆解品牌敘事與動態網頁的關係，累積超過 500 名線上參與者。",
    achievementThreeTitle: "完成跨國品牌官網專案",
    achievementThreeBody: "和行銷、產品與工程團隊跨時區合作，於六週內交付多語系網站。",
    extraEyebrow: "更多資訊",
    extraTitle: "除了工作，我也持續經營自己的靈感來源。",
    extraOneTitle: "興趣",
    extraOneBody: "街頭攝影、黑膠音樂、咖啡手沖、收集展覽海報。",
    extraTwoTitle: "技能",
    extraTwoBody: "Figma、HTML / CSS / JavaScript、Framer、Notion、品牌敘事規劃。",
    extraThreeTitle: "合作偏好",
    extraThreeBody: "喜歡與重視內容品質、節奏效率與視覺細節的團隊一起工作。",
    contactEyebrow: "聯絡我",
    contactTitle: "如果你正在規劃一個值得被好好呈現的作品，我很樂意聊聊。",
    contactBody: "以下資訊皆為示意用假資料，你之後可以直接替換成自己的 Email、社群連結與所在地。",
    contactLocation: "目前位於台北，可遠端與全球合作。",
    footerText: "© 2026 Alex Chen. 這是一個雙語個人電子名片網站示範。"
  },
  en: {
    navAbout: "About",
    navAchievements: "Highlights",
    navContact: "Contact",
    eyebrow: "Digital Product Designer / Frontend Creator",
    heroName: "Alex Chen",
    heroInterest: "I like turning brand stories, interface craft, and code details into one seamless experience.",
    heroDescription: "I build digital experiences that balance aesthetics and business value, with strengths in product design, interactive development, and cross-functional collaboration.",
    heroPrimary: "Contact Me",
    heroSecondary: "About Me",
    heroCardLabel: "Current Status",
    heroCardTitle: "Open for Collaboration",
    heroCardBody: "Available for brand websites, personal pages, interactive showcases, and product prototyping.",
    statOne: "Years across design and development",
    statTwo: "Brand and digital product projects delivered",
    statThree: "International product launches with global teams",
    aboutEyebrow: "About",
    aboutTitle: "Between design, technology, and communication, I enjoy being the one who connects the dots.",
    aboutCardTitle: "Profile",
    aboutCardBody: "With a background in both technology and design, I have worked in startups, brand consultancies, and freelance projects, shaping ideas from user needs all the way to launch.",
    focusCardTitle: "What I Care About",
    focusOne: "Making complex information intuitive and easy to grasp",
    focusTwo: "Using motion to strengthen storytelling and memorability",
    focusThree: "Creating clearer and more efficient team workflows",
    achievementEyebrow: "Highlights",
    achievementTitle: "A few representative milestones and experiences.",
    achievementOneTitle: "Led a SaaS redesign launch",
    achievementOneBody: "Aligned research, design, and frontend execution to improve signup conversion by 28%.",
    achievementTwoTitle: "Spoke at a design community event",
    achievementTwoBody: "Shared case studies on interactive storytelling and branded web experiences with 500+ online attendees.",
    achievementThreeTitle: "Delivered a global brand website",
    achievementThreeBody: "Collaborated across marketing, product, and engineering teams in multiple time zones to ship a multilingual site in six weeks.",
    extraEyebrow: "More",
    extraTitle: "Outside of work, I keep building a personal source of inspiration.",
    extraOneTitle: "Interests",
    extraOneBody: "Street photography, vinyl records, hand-brewed coffee, and collecting exhibition posters.",
    extraTwoTitle: "Skills",
    extraTwoBody: "Figma, HTML / CSS / JavaScript, Framer, Notion, and brand storytelling strategy.",
    extraThreeTitle: "Preferred Collaborations",
    extraThreeBody: "I enjoy working with teams that value strong content, efficient rhythm, and refined visual details.",
    contactEyebrow: "Contact",
    contactTitle: "If you're building something worth presenting beautifully, I'd love to talk.",
    contactBody: "Everything below uses placeholder data for now, so you can replace the email, social links, and location later.",
    contactLocation: "Based in Taipei, available for remote collaboration worldwide.",
    footerText: "© 2026 Alex Chen. Built as a bilingual personal card experience."
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const textNodes = document.querySelectorAll("[data-i18n]");

function applyLanguage(lang) {
  const locale = translations[lang] ? lang : "zh-Hant";
  document.documentElement.lang = locale;
  textNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[locale][key]) {
      node.textContent = translations[locale][key];
    }
  });
  langToggle.textContent = locale === "zh-Hant" ? "EN" : "中";
  localStorage.setItem("preferredLanguage", locale);
}

function applyTheme(theme) {
  const activeTheme = theme === "dark" ? "dark" : "light";
  root.dataset.theme = activeTheme;
  themeToggle.setAttribute("aria-label", activeTheme === "dark" ? "Switch to light mode" : "切換深色主題");
  localStorage.setItem("preferredTheme", activeTheme);
}

langToggle.addEventListener("click", () => {
  const nextLang = document.documentElement.lang === "zh-Hant" ? "en" : "zh-Hant";
  applyLanguage(nextLang);
});

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

function initializePreferences() {
  const savedLanguage = localStorage.getItem("preferredLanguage") || "zh-Hant";
  const savedTheme = localStorage.getItem("preferredTheme")
    || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  applyLanguage(savedLanguage);
  applyTheme(savedTheme);
}

function initializeAnimations() {
  if (!window.gsap) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".site-header", {
    y: -24,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
  });

  gsap.from(".hero-copy > *", {
    y: 28,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
    delay: 0.2
  });

  gsap.from(".hero-card", {
    scale: 0.92,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.35
  });

  gsap.to(".floating-chip", {
    y: "-=10",
    duration: 2.2,
    ease: "sine.inOut",
    stagger: 0.2,
    repeat: -1,
    yoyo: true
  });

  document.querySelectorAll(".reveal").forEach((element) => {
    gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%"
      }
    });
  });
}

initializePreferences();
initializeAnimations();
