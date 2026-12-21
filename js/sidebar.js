const LOGO_SRC = "img/logo.svg";

const MENU_ITEMS = [
  { id: "courses", label: "Курсы", icon: "img/courses.svg", href: "index.html" },
  { id: "lessons", label: "Занятия", icon: "img/lessons.svg", href: "#" },
  { id: "tasks", label: "Задания", icon: "img/tasks.svg", href: "#" },
  { id: "inbox", label: "Входящие", icon: "img/inbox.svg", href: "#", badges: [{ text: "2", type: "danger" }, { text: "9", type: "muted" }] },
  {
    id: "staff",
    label: "Сотрудники",
    icon: "img/staff.svg",
    hasArrow: true,
    children: [
      { label: "Список сотрудников", href: "#" },
      { label: "Отделы и должности", href: "#" }
    ]
  },
  { id: "students", label: "Ученики", icon: "img/students.svg", href: "#" },
  { id: "sales", label: "Продажи", icon: "img/sales.svg", href: "#" },
  { id: "money", label: "Деньги", icon: "img/money.svg", href: "#" },
  { id: "catalog", label: "Каталог", icon: "img/catalog.svg", href: "#" },
  {
    id: "documents",
    label: "Документы",
    icon: "img/documents.svg",
    badges: [{ text: "227", type: "muted" }],
    children: [
      { label: "Входящие", href: "documents-in.html", badge: "227" },
      { label: "Исходящие", href: "#" },
      { label: "База знаний", href: "#" }
    ]
  },
  { id: "contacts", label: "Контакты", icon: "img/contacts.svg", href: "#", badges: [{ text: "1", type: "danger" }, { text: "57", type: "muted" }] },
  { id: "meetings", label: "Встречи", icon: "img/meetings.svg", href: "#", badges: [{ text: "3", type: "danger" }] },
  {
    id: "calendar",
    label: "Календарь",
    icon: "img/calendar.svg",
    hasArrow: true,
    children: [
      { label: "Расписание занятий", href: "#" },
      { label: "График отпусков", href: "#" }
    ]
  },
  { id: "profile", label: "Эванс Э.К.", isUser: true, initials: "ЭЭ", href: "#" },
  { id: "settings", label: "Настройки", icon: "img/settings.svg", href: "#" }
];

document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("app-sidebar");
  if (!container) return;

  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  const popover = document.createElement("div");
  popover.className = "nav-popover";
  popover.id = "nav-popover";
  document.body.appendChild(popover);

  container.className = "sidebar";
  container.innerHTML =
    '<div class="sidebar-header">' +
      '<a href="index.html" class="brand-logo">' +
        '<img src="' + LOGO_SRC + '" alt="Saby LMS" style="height: 32px; width: auto; display: block;">' +
      '</a>' +
    '</div>' +
    '<div class="sidebar-section-title">' +
      '<svg width="14" height="10" viewBox="21 54 14 10" fill="none"><path d="M21 54.9844H35V55.9844H21V54.9844ZM21 58.9844H35V59.9844H21V58.9844ZM35 63.9844H21V62.9844H35V63.9844Z" fill="#8991A9"/></svg>' +
      '<span>ОПТИМАЛЬНАЯ</span>' +
    '</div>' +
    '<ul class="nav-list" id="nav-list"></ul>';

  const navList = document.getElementById("nav-list");

  MENU_ITEMS.forEach(function (item) {
    const li = document.createElement("li");
    li.className = "nav-item";

    const isChildActive = item.children && item.children.some(function (c) { return c.href === currentFile; });
    const isActive = item.href === currentFile || isChildActive;

    const badgesHtml = (item.badges || [])
      .map(function (b) { return '<span class="badge-' + b.type + '">' + b.text + '</span>'; })
      .join("");

    const arrowHtml = item.hasArrow
      ? '<svg class="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
      : "";

    const iconHtml = item.isUser
      ? '<span class="user-avatar">' + item.initials + '</span>'
      : '<img src="' + item.icon + '" alt="" class="nav-icon">';

    const hrefAttr = item.children ? "javascript:void(0)" : item.href;
    const activeClass = isActive ? "active" : "";

    li.innerHTML =
      '<a href="' + hrefAttr + '" class="nav-link ' + activeClass + '" data-id="' + item.id + '">' +
        '<span class="nav-left">' +
          iconHtml +
          '<span class="nav-label">' + item.label + '</span>' +
        '</span>' +
        '<span class="nav-right">' +
          badgesHtml +
          arrowHtml +
        '</span>' +
      '</a>';

    if (item.children) {
      const link = li.querySelector(".nav-link");
      link.addEventListener("click", function (e) {
        e.stopPropagation();
        openPopover(item, link, currentFile);
      });
    }

    navList.appendChild(li);
  });

  function openPopover(item, triggerEl, activeFile) {
    const rect = triggerEl.getBoundingClientRect();
    const iconHtml = '<img src="' + item.icon + '" alt="" class="nav-icon">';

    const childrenHtml = item.children
      .map(function (child) {
        const childActiveClass = child.href === activeFile ? "active" : "";
        const childBadge = child.badge ? '<span class="badge-muted">' + child.badge + '</span>' : "";
        return (
          '<li>' +
            '<a href="' + child.href + '" class="popover-link ' + childActiveClass + '">' +
              '<span>' + child.label + '</span>' +
              childBadge +
            '</a>' +
          '</li>'
        );
      })
      .join("");

    popover.innerHTML =
      '<div class="popover-header">' +
        iconHtml +
        '<span>' + item.label + '</span>' +
        '<button class="popover-close" id="popover-close-btn" title="Закрыть">×</button>' +
      '</div>' +
      '<ul class="popover-list">' +
        childrenHtml +
      '</ul>';

    const topPos = Math.min(rect.top - 8, window.innerHeight - 220);
    popover.style.top = Math.max(12, topPos) + "px";
    popover.classList.add("open");

    document.getElementById("popover-close-btn").addEventListener("click", closePopover);
  }

  function closePopover() {
    popover.classList.remove("open");
  }

  document.addEventListener("click", function (e) {
    if (!popover.contains(e.target)) {
      closePopover();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePopover();
  });
});
