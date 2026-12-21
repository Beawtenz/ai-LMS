const ICONS = {
  logo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M4 5L12 11L20 5L14 19L12 13L4 5Z" fill="#0077FF"/>
  </svg>`,
  courses: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  lessons: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>`,
  tasks: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>`,
  inbox: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 14l2 2 4-4"/></svg>`,
  staff: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
  students: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/><rect x="14" y="13" width="6" height="5" rx="1"/></svg>`,
  sales: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="10" width="20" height="10" rx="2"/><path d="M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4"/><line x1="6" y1="15" x2="18" y2="15"/></svg>`,
  money: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6a4 4 0 010 8H9V4z"/><path d="M9 12h7M9 16h5M9 4v16"/></svg>`,
  catalog: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-2-4H5L3 8"/><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M10 12h4"/></svg>`,
  documents: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  contacts: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>`,
  meetings: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
  calendar: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  settings: `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  chevronRight: `<svg class="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`
};

const MENU_ITEMS = [
  { id: "courses", label: "Курсы", icon: "courses", href: "index.html" },
  { id: "lessons", label: "Занятия", icon: "lessons", href: "#" },
  { id: "tasks", label: "Задания", icon: "tasks", href: "#" },
  { id: "inbox", label: "Входящие", icon: "inbox", href: "#", badges: [{ text: "2", type: "danger" }, { text: "9", type: "muted" }] },
  {
    id: "staff",
    label: "Сотрудники",
    icon: "staff",
    hasArrow: true,
    children: [
      { label: "Список сотрудников", href: "#" },
      { label: "Отделы и должности", href: "#" }
    ]
  },
  { id: "students", label: "Ученики", icon: "students", href: "#" },
  { id: "sales", label: "Продажи", icon: "sales", href: "#" },
  { id: "money", label: "Деньги", icon: "money", href: "#" },
  { id: "catalog", label: "Каталог", icon: "catalog", href: "#" },
  {
    id: "documents",
    label: "Документы",
    icon: "documents",
    badges: [{ text: "227", type: "muted" }],
    children: [
      { label: "Входящие", href: "documents-in.html", badge: "227" },
      { label: "Исходящие", href: "#" },
      { label: "База знаний", href: "#" }
    ]
  },
  { id: "contacts", label: "Контакты", icon: "contacts", href: "#", badges: [{ text: "1", type: "danger" }, { text: "57", type: "muted" }] },
  { id: "meetings", label: "Встречи", icon: "meetings", href: "#", badges: [{ text: "3", type: "danger" }] },
  {
    id: "calendar",
    label: "Календарь",
    icon: "calendar",
    hasArrow: true,
    children: [
      { label: "Расписание занятий", href: "#" },
      { label: "График отпусков", href: "#" }
    ]
  },
  { id: "profile", label: "Эванс Э.К.", isUser: true, initials: "ЭЭ", href: "#" },
  { id: "settings", label: "Настройки", icon: "settings", href: "#" }
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("app-sidebar");
  if (!container) return;

  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  const popover = document.createElement("div");
  popover.className = "nav-popover";
  popover.id = "nav-popover";
  document.body.appendChild(popover);

  container.className = "sidebar";
  container.innerHTML = `
    <div class="sidebar-header">
      <a href="index.html" class="brand-logo">
        ${ICONS.logo}
        <span><span class="brand-main">saby</span><span class="brand-sub">lms</span></span>
      </a>
      <button class="sidebar-more-btn" title="Ещё">•••</button>
    </div>
    <div class="sidebar-section-title">
      <span>≡</span>
      <span>ОПТИМАЛЬНАЯ</span>
    </div>
    <ul class="nav-list" id="nav-list"></ul>
  `;

  const navList = document.getElementById("nav-list");

  MENU_ITEMS.forEach((item) => {
    const li = document.createElement("li");
    li.className = "nav-item";

    const isChildActive = item.children && item.children.some((c) => c.href === currentFile);
    const isActive = item.href === currentFile || isChildActive;

    const badgesHtml = (item.badges || [])
      .map((b) => `<span class="badge-${b.type}">${b.text}</span>`)
      .join("");

    const arrowHtml = item.hasArrow ? ICONS.chevronRight : "";

    const iconHtml = item.isUser
      ? `<span class="user-avatar">${item.initials}</span>`
      : ICONS[item.icon] || "";

    li.innerHTML = `
      <a href="${item.children ? "javascript:void(0)" : item.href}"
         class="nav-link ${isActive ? "active" : ""}"
         data-id="${item.id}">
        <span class="nav-left">
          ${iconHtml}
          <span class="nav-label">${item.label}</span>
        </span>
        <span class="nav-right">
          ${badgesHtml}
          ${arrowHtml}
        </span>
      </a>
    `;

    if (item.children) {
      const link = li.querySelector(".nav-link");
      link.addEventListener("click", (e) => {
        e.stopPropagation();
        openPopover(item, link, currentFile);
      });
    }

    navList.appendChild(li);
  });

  function openPopover(item, triggerEl, activeFile) {
    const rect = triggerEl.getBoundingClientRect();
    const iconHtml = ICONS[item.icon] || "";

    const childrenHtml = item.children
      .map(
        (child) => `
        <li>
          <a href="${child.href}" class="popover-link ${child.href === activeFile ? "active" : ""}">
            <span>${child.label}</span>
            ${child.badge ? `<span class="badge-muted">${child.badge}</span>` : ""}
          </a>
        </li>`
      )
      .join("");

    popover.innerHTML = `
      <div class="popover-header">
        ${iconHtml}
        <span>${item.label}</span>
        <button class="popover-close" id="popover-close-btn" title="Закрыть">×</button>
      </div>
      <ul class="popover-list">
        ${childrenHtml}
      </ul>
    `;

    const topPos = Math.min(rect.top - 8, window.innerHeight - 220);
    popover.style.top = `${Math.max(12, topPos)}px`;
    popover.classList.add("open");
    document.getElementById("popover-close-btn").addEventListener("click", closePopover);
  }

  function closePopover() {
    popover.classList.remove("open");
  }

  document.addEventListener("click", (e) => {
    if (!popover.contains(e.target)) {
      closePopover();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePopover();
  });
});

