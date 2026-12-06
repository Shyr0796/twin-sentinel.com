const copy = {
  "zh": {
    "homeLabel": "Twin Sentinel 首页",
    "navLabel": "主要导航",
    "introLink": "介绍",
    "newsLink": "研究与动态",
    "productsLink": "产品",
    "button": "EN",
    "label": "Switch to English",
    "heroLabel": "数字孪生 · 人工智能 · 机器人",
    "description": "灵境未然聚焦室内安全场景，融合数字孪生、人工智能与移动机器人，构建从实时感知、风险研判到现场响应的主动安全系统。",
    "readUpdates": "浏览研究与动态",
    "alt": "室内建筑、数字孪生模型与智能巡检机器人的概念场景",
    "heroCaption": "室内巡检与数字孪生概念图",
    "researchHeading": "研究与动态",
    "newsIntro": "我们在探索如何用数字孪生、人工智能和机器人，让室内安全系统更早发现风险、作出响应。",
    "newsTitle": "灵境未然团队举行首次项目研讨会",
    "newsCaption": "《室内智慧消防机器人与数字孪生智能管控系统》商业计划书封面",
    "newsType": "团队动态",
    "newsDate": "2026 年 9 月 16 日",
    "newsBody1": "9 月 16 日下午，灵境未然团队举行了首次项目研讨会。宋春作了专题报告，向团队成员介绍项目的核心内容与总体构想。",
    "productsHeading": "产品与系统",
    "productStatus": "研发中",
    "productTitle": "Twin Sentinel 室内智慧消防机器人系统",
    "productDescription": "面向室内复杂场景，融合移动机器人、环境感知与数字孪生技术。目前处于研发与验证阶段，更多信息将在阶段验证完成后发布。",
    "location": "中国广州",
    "backToUpdates": "返回研究与动态",
    "newsBody2": "与会成员围绕项目方案、技术路线与下一阶段工作展开了交流讨论，为后续协同推进项目奠定了基础。",
    "heroTitle1": "提早发现",
    "heroTitle2": "室内风险",
    "latest": "近期动态",
    "allUpdates": "查看全部",
    "archiveHeading": "全部动态",
    "footerContact": "联系团队",
    "articleDescription": "灵境未然团队于 2026 年 9 月 16 日举行首次项目研讨会，讨论项目方案、技术路线与下一阶段工作。",
    "homeTitle": "灵境未然 · Twin Sentinel"
  },
  "en": {
    "homeLabel": "Twin Sentinel home",
    "navLabel": "Main navigation",
    "introLink": "About",
    "newsLink": "Research & updates",
    "productsLink": "Products",
    "button": "中文",
    "label": "切换至中文",
    "heroLabel": "Digital twins · AI · Robotics",
    "description": "Twin Sentinel integrates digital twins, AI and mobile robotics to build proactive indoor safety systems—from real-time sensing and risk assessment to on-site response.",
    "readUpdates": "Explore our research",
    "alt": "Concept scene of an indoor building, its digital twin and an autonomous inspection robot",
    "heroCaption": "Concept for indoor inspection and digital twins",
    "researchHeading": "Research & updates",
    "newsIntro": "We explore how digital twins, AI, and robotics can help indoor safety systems detect and respond to risks sooner.",
    "newsTitle": "Twin Sentinel Holds Its First Project Workshop",
    "newsCaption": "Business plan cover for the indoor smart firefighting robot and digital twin management system",
    "newsType": "Team update",
    "newsDate": "September 16, 2026",
    "newsBody1": "On the afternoon of September 16, the Twin Sentinel team held its first project workshop. Chun Song delivered a presentation introducing the project's core content and overall concept to the team.",
    "productsHeading": "Products & systems",
    "productStatus": "In development",
    "productTitle": "Twin Sentinel Indoor Smart Firefighting Robot System",
    "productDescription": "Designed for complex indoor environments, the system integrates mobile robotics, environmental sensing and digital-twin technology. It is currently in development and validation, with further information to follow after milestone testing.",
    "location": "Guangzhou, China",
    "backToUpdates": "Back to research & updates",
    "newsBody2": "Team members discussed the project plan, technical roadmap and next-stage priorities, laying the groundwork for coordinated progress.",
    "heroTitle1": "Seeing indoor risks",
    "heroTitle2": "sooner",
    "latest": "Latest update",
    "allUpdates": "View all updates",
    "archiveHeading": "All updates",
    "footerContact": "Contact the team",
    "articleDescription": "Twin Sentinel held its first project workshop on September 16, 2026, discussing the project plan, technical roadmap, and next steps.",
    "homeTitle": "Twin Sentinel | Proactive indoor safety"
  }
};

const language = document.querySelector("#language");
const preferenceKey = "twin-sentinel-locale";
let locale = document.documentElement.lang === "en" ? "en" : "zh";

try {
  const preferred = localStorage.getItem(preferenceKey);
  if (preferred === "en" || preferred === "zh") locale = preferred;
} catch {
  // The current page can still switch languages when storage is unavailable.
}

function applyLanguage() {
  const strings = copy[locale];
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";

  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = strings[element.dataset.i18n];
  }
  for (const element of document.querySelectorAll("[data-i18n-alt]")) {
    element.alt = strings[element.dataset.i18nAlt];
  }
  for (const element of document.querySelectorAll("[data-i18n-label]")) {
    element.setAttribute("aria-label", strings[element.dataset.i18nLabel]);
  }

  const titleKey = document.body.dataset.titleKey;
  if (titleKey) {
    document.title = titleKey === "homeTitle" ? strings[titleKey] : `${strings[titleKey]} | Twin Sentinel`;
  }
  const descriptionKey = document.body.dataset.descriptionKey;
  if (descriptionKey) {
    document.querySelector('meta[name="description"]').content = strings[descriptionKey];
  }
}

language.addEventListener("click", () => {
  locale = locale === "zh" ? "en" : "zh";
  applyLanguage();
  try {
    localStorage.setItem(preferenceKey, locale);
  } catch {
    // Keep the current selection in memory.
  }
});

applyLanguage();
