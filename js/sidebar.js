const ICONS = {
  logo: '<div class="brand-icon-circle"><svg width="24" height="24" viewBox="16 10 24 26" fill="none"><path d="M33.2969 18.9844L33.7656 20.5781L23.2188 34.5C23.4062 34.1875 23.9219 33.2031 24.7656 31.5469C24.7969 31.4531 24.8438 31.3594 24.9062 31.2656L25 31.0781C25 31.0469 25.0156 31.0156 25.0469 30.9844L25.1406 30.75C25.1406 30.7188 25.1562 30.6875 25.1875 30.6562L25.2812 30.4688C25.625 29.8125 25.9531 29.1406 26.2656 28.4531L26.4531 28.125C26.7969 27.4375 27.1406 26.7344 27.4844 26.0156L27.625 25.8281C27.625 25.7969 27.6406 25.7656 27.6719 25.7344L27.7656 25.5C27.7969 25.4688 27.8125 25.4375 27.8125 25.4062L27.9531 25.1719C27.9844 25.0781 28.0312 24.9688 28.0938 24.8438L19.5625 11.3906L31.0469 18.7969C31.4531 17.9531 31.9219 17.0156 32.4531 15.9844L36.4375 14.7656L33.2969 18.9844Z" fill="#0085F2"/></svg></div>',
  burger: '<svg width="14" height="10" viewBox="21 54 14 10" fill="none"><path d="M21 54.9844H35V55.9844H21V54.9844ZM21 58.9844H35V59.9844H21V58.9844ZM35 63.9844H21V62.9844H35V63.9844Z" fill="#8991A9"/></svg>',
  courses: '<svg class="nav-icon" viewBox="17 89 22 22" fill="none"><path d="M28 99.6914L36.2617 96.332L28.9766 93.0508L20.5977 96.332L28 99.6914ZM33.9961 104.359L28.0195 107.445L22.0039 104.359V99.4961H23V103.773L28.0195 106.312L33 103.773V99.4961H33.9961V104.359ZM38 96V100.492H37.0039V97.0938L28 100.785L18.0195 96.3125L28.9961 91.9766L38 96Z" fill="currentColor"/></svg>',
  lessons: '<svg class="nav-icon" viewBox="17 129 22 22" fill="none"><path d="M24.25 132.289V131.039C24.25 130.622 24.4583 130.414 24.875 130.414C25.0312 130.414 25.1745 130.479 25.3047 130.609C25.4349 130.714 25.5 130.857 25.5 131.039V132.289H30.5V131.039C30.5 130.622 30.7083 130.414 31.125 130.414C31.2812 130.414 31.4245 130.479 31.5547 130.609C31.6849 130.714 31.75 130.857 31.75 131.039V132.289H34.25C34.9271 132.289 35.513 132.536 36.0078 133.031C36.5026 133.5 36.75 134.073 36.75 134.75V147.25C36.75 147.927 36.5026 148.513 36.0078 149.008C35.513 149.503 34.9271 149.75 34.25 149.75H21.75C21.0729 149.75 20.487 149.503 19.9922 149.008C19.4974 148.513 19.25 147.927 19.25 147.25V134.75C19.25 134.073 19.4974 133.5 19.9922 133.031C20.487 132.536 21.0729 132.289 21.75 132.289H24.25ZM20.5 147.25C20.5 147.615 20.6172 147.914 20.8516 148.148C21.0859 148.383 21.3854 148.5 21.75 148.5H34.25C34.6146 148.5 34.9141 148.383 35.1484 148.148C35.3828 147.914 35.5 147.615 35.5 147.25V134.75C35.5 134.385 35.3828 134.086 35.1484 133.852C34.9141 133.617 34.6146 133.5 34.25 133.5H31.75V134.75C31.75 134.932 31.6849 135.089 31.5547 135.219C31.4245 135.323 31.2812 135.375 31.125 135.375C30.7083 135.375 30.5 135.167 30.5 134.75V133.5H25.5V134.75C25.5 134.932 25.4349 135.089 25.3047 135.219C25.1745 135.323 25.0312 135.375 24.875 135.375C24.4583 135.375 24.25 135.167 24.25 134.75V133.5H21.75C21.3854 133.5 21.0859 133.617 20.8516 133.852C20.6172 134.086 20.5 134.385 20.5 134.75V147.25ZM23 140.375C23 140.01 23.1172 139.711 23.3516 139.477C23.5859 139.242 23.8854 139.125 24.25 139.125C24.6146 139.125 24.9141 139.242 25.1484 139.477C25.3828 139.711 25.5 140.01 25.5 140.375C25.5 140.74 25.3828 141.039 25.1484 141.273C24.9141 141.508 24.6146 141.625 24.25 141.625C23.8854 141.625 23.5859 141.508 23.3516 141.273C23.1172 141.039 23 140.74 23 140.375ZM26.75 140.375C26.75 140.01 26.8672 139.711 27.1016 139.477C27.3359 139.242 27.6354 139.125 28 139.125C28.3646 139.125 28.6641 139.242 28.8984 139.477C29.1328 139.711 29.25 140.01 29.25 140.375C29.25 140.74 29.1328 141.039 28.8984 141.273C28.6641 141.508 28.3646 141.625 28 141.625C27.6354 141.625 27.3359 141.508 27.1016 141.273C26.8672 141.039 26.75 140.74 26.75 140.375ZM31.75 139.125C32.1146 139.125 32.4141 139.242 32.6484 139.477C32.8828 139.711 33 140.01 33 140.375C33 140.74 32.8828 141.039 32.6484 141.273C32.4141 141.508 32.1146 141.625 31.75 141.625C31.3854 141.625 31.0859 141.508 30.8516 141.273C30.6172 141.039 30.5 140.74 30.5 140.375C30.5 140.01 30.6172 139.711 30.8516 139.477C31.0859 139.242 31.3854 139.125 31.75 139.125ZM24.25 142.875C24.6146 142.875 24.9141 142.992 25.1484 143.227C25.3828 143.461 25.5 143.76 25.5 144.125C25.5 144.49 25.3828 144.789 25.1484 145.023C24.9141 145.258 24.6146 145.375 24.25 145.375C23.8854 145.375 23.5859 145.258 23.3516 145.023C23.1172 144.789 23 144.49 23 144.125C23 143.76 23.1172 143.461 23.3516 143.227C23.5859 142.992 23.8854 142.875 24.25 142.875ZM28 142.875C28.3646 142.875 28.6641 142.992 28.8984 143.227C29.1328 143.461 29.25 143.76 29.25 144.125C29.25 144.49 29.1328 144.789 28.8984 145.023C28.6641 145.258 28.3646 145.375 28 145.375C27.6354 145.375 27.3359 145.258 27.1016 145.023C26.8672 144.789 26.75 144.49 26.75 144.125C26.75 143.76 26.8672 143.461 27.1016 143.227C27.3359 142.992 27.6354 142.875 28 142.875Z" fill="currentColor"/></svg>',
  tasks: '<svg class="nav-icon" viewBox="17 169 22 22" fill="none"><path d="M34.0938 176.977L25.1289 185.902L25.0508 187.25L26.5742 186.898L35.3438 178.188L34.0938 176.977ZM35.9492 175.16L35.2266 175.824L36.5156 177.074L37.1602 176.41L35.9492 175.16ZM27.0039 179.496V180.492H22.0039V179.496H27.0039ZM28.9961 177.504V178.5H22.0039V177.504H28.9961ZM22.0039 170.492V171.508H23V170.492H23.9961V171.508H28V170.492H28.9961V171.508H29.9922V170.492H31.0078V171.508H32.0039C32.5508 171.508 33.0195 171.703 33.4102 172.094C33.8008 172.484 33.9961 172.953 33.9961 173.5V175.004H33V173.5C33 173.227 32.9023 172.992 32.707 172.797C32.5247 172.602 32.2969 172.504 32.0234 172.504H31.0078V173.5H29.9922V172.504H28.9961V173.5H28V172.504H23.9961V173.5H23V172.504H22.0039V173.5H21.0078V172.504H19.9922C19.7188 172.504 19.4844 172.602 19.2891 172.797C19.0938 172.992 18.9961 173.227 18.9961 173.5V187.504C18.9961 187.777 19.0872 188.012 19.2695 188.207C19.4648 188.402 19.6992 188.5 19.9727 188.5H32.0039C32.2773 188.5 32.5117 188.409 32.707 188.227C32.9023 188.031 33 187.81 33 187.562V182.992H33.9961V187.504C33.9961 187.921 33.7943 188.357 33.3906 188.812C32.987 189.268 32.5768 189.496 32.1602 189.496H19.6602C19.2305 189.496 18.8464 189.327 18.5078 188.988C18.1693 188.65 18 188.266 18 187.836V173.5C18 172.953 18.1953 172.484 18.5859 172.094C18.9766 171.703 19.4388 171.508 19.9727 171.508H21.0078V170.492H22.0039ZM27.0039 187.484C26.9779 187.497 26.9453 187.517 26.9062 187.543C26.8802 187.556 26.8542 187.562 26.8281 187.562L24.7383 188.031H24.6797C24.6406 188.031 24.6016 188.025 24.5625 188.012C24.5234 187.986 24.4844 187.96 24.4453 187.934C24.4062 187.908 24.3802 187.875 24.3672 187.836C24.3542 187.797 24.3477 187.758 24.3477 187.719V187.66L24.4844 185.727C24.4844 185.688 24.4909 185.655 24.5039 185.629C24.5169 185.59 24.5365 185.551 24.5625 185.512L33.8594 176.254C33.8984 176.228 33.931 176.208 33.957 176.195C33.9961 176.182 34.0286 176.176 34.0547 176.176H34.1523C34.1784 176.176 34.2044 176.182 34.2305 176.195C34.2695 176.208 34.3086 176.228 34.3477 176.254L36.0469 177.934C36.099 178.012 36.125 178.096 36.125 178.188C36.125 178.279 36.099 178.357 36.0469 178.422L33 181.449L27.0039 187.484ZM31.0078 175.492V176.508H22.0039V175.492H31.0078ZM35.7344 174.457C35.7995 174.392 35.8711 174.359 35.9492 174.359C36.0404 174.359 36.1185 174.392 36.1836 174.457L37.9023 176.176C37.9284 176.202 37.9479 176.234 37.9609 176.273C37.987 176.312 38 176.358 38 176.41C38 176.449 37.987 176.488 37.9609 176.527C37.9479 176.566 37.9284 176.605 37.9023 176.645L36.75 177.797C36.7109 177.823 36.6719 177.842 36.6328 177.855C36.6068 177.868 36.5807 177.875 36.5547 177.875H36.457C36.431 177.875 36.3984 177.868 36.3594 177.855C36.3333 177.842 36.3008 177.823 36.2617 177.797L34.5039 176.039C34.4779 176 34.4518 175.961 34.4258 175.922C34.4128 175.883 34.4062 175.837 34.4062 175.785C34.4062 175.746 34.4128 175.707 34.4258 175.668C34.4518 175.629 34.4844 175.596 34.5234 175.57L35.7344 174.457Z" fill="currentColor"/></svg>',
  inbox: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 14l2 2 4-4"/></svg>',
  staff: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
  students: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/><rect x="14" y="13" width="6" height="5" rx="1"/></svg>',
  sales: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="10" width="20" height="10" rx="2"/><path d="M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4"/><line x1="6" y1="15" x2="18" y2="15"/></svg>',
  money: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6a4 4 0 010 8H9V4z"/><path d="M9 12h7M9 16h5M9 4v16"/></svg>',
  catalog: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-2-4H5L3 8"/><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M10 12h4"/></svg>',
  documents: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',

  contacts: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>',
  meetings: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
  calendar: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  settings: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
  chevronRight: '<svg class="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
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
        ICONS.logo +
        '<span class="brand-text"><span class="brand-main">saby</span><span class="brand-sub">lms</span></span>' +
      '</a>' +
    '</div>' +
    '<div class="sidebar-section-title">' +
      ICONS.burger +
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

    const arrowHtml = item.hasArrow ? ICONS.chevronRight : "";

    const iconHtml = item.isUser
      ? '<span class="user-avatar">' + item.initials + '</span>'
      : ICONS[item.icon] || "";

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
    const iconHtml = ICONS[item.icon] || "";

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
