const config = {
  author: "Chris Zhang",
  publicEmail: "", // 仅填写已允许公开的业务邮箱
  defaultCover: "work-08",
};

const projects = [
  {
    number: "01",
    id: "flavor",
    filter: "风味",
    field: "餐饮与风味传播",
    cover: {
      slug: "work-01",
      board: "#D9E0E3",
      colors: ["#061B39", "#C96A26", "#E34F2D"],
      claim: "深蓝衬底，让烤痕和虾壳更显暖意。",
      explanation: "右上两块橙红一高一低，呼应虾壳的颜色，把视线从左上角的白色标题带到餐盘。",
      crop: [43, 44, 1.85],
      detail: "深蓝背景上的烤虾与鱿鱼",
    },
    title: "风味与餐桌",
    titleEn: "Flavor & Table Stories",
    description:
      "从海鲜、糕点到秋日热食，以食物质感和季节气息建立画面温度，让产品卖点转化为可感知的味觉想象。",
    tags: ["餐饮视觉", "食品传播", "场景叙事"],
    items: [
      { slug: "work-01", title: "海风入席", width: 654 },
      { slug: "work-05", title: "把春天撕开", width: 574 },
      { slug: "work-06", title: "一锅入秋", width: 510, third: true },
      { slug: "work-10", title: "一器一席", width: 733, third: true },
      { slug: "work-19", title: "脆到暂停一秒", width: 733, third: true },
    ],
  },
  {
    number: "02",
    id: "product",
    filter: "产品",
    field: "产品与品牌视觉",
    cover: {
      slug: "work-08",
      board: "#E6EAD9",
      colors: ["#14301B", "#A3B846", "#F2A8A0"],
      claim: "水流从标题旁落下，把视线带进杯中。",
      explanation: "瓶口紧挨着「夏」字。视线顺着气泡和青梅落到杯脚，再转向左下角加粗放大的新品价。",
      crop: [60, 43, 2.1],
      detail: "水流落进杯中，青梅浮在气泡之间",
    },
    title: "产品与新鲜感",
    titleEn: "Product & Fresh Energy",
    description:
      "以冷暖光感、果味色彩与轻科技氛围塑造产品性格，在第一视觉中同步传递功能、口感与使用场景。",
    tags: ["产品海报", "饮品传播", "电商视觉"],
    items: [
      { slug: "work-03", title: "一夜复位", width: 612, third: true },
      { slug: "work-04", title: "醒得更有柚", width: 654, third: true },
      { slug: "work-08", title: "青梅醒夏", width: 732, third: true },
      { slug: "work-14", title: "把选择交给时间", width: 516 },
      { slug: "work-17", title: "早餐就位", width: 733 },
    ],
  },
  {
    number: "03",
    id: "travel",
    filter: "旅行",
    field: "旅行与目的地叙事",
    cover: {
      slug: "work-02",
      board: "#E9E1D4",
      colors: ["#507480", "#E3D7C8", "#C8A143"],
      claim: "田埂上的小人，给群山标出了尺度。",
      explanation: "左侧票签收住标题，右侧留给山雾。层层田埂绕向一个小小的身影，远山因此显得更辽阔。",
      crop: [72, 66, 2.35],
      detail: "金色梯田的弯道上站着一个人",
    },
    title: "目的地叙事",
    titleEn: "Destination Stories",
    description:
      "用自然光、路径与地域色彩组织旅行想象，让每一张海报既是目的地介绍，也是一次即刻出发的情绪邀请。",
    tags: ["旅行海报", "目的地营销", "氛围视觉"],
    items: [
      { slug: "work-02", title: "风从梯田来", width: 668 },
      { slug: "work-07", title: "沿风走到海的转角", width: 510 },
      { slug: "work-11", title: "把公路开进银河", width: 509, third: true },
      { slug: "work-12", title: "慢慢抵达", width: 732, third: true },
      { slug: "work-13", title: "山城晚霞", width: 670, third: true },
      { slug: "work-15", title: "把颜色走成地图", width: 733 },
      { slug: "work-18", title: "芦苇回声", width: 733 },
    ],
  },
  {
    number: "04",
    id: "lifestyle",
    filter: "生活方式",
    field: "运动与生活方式",
    cover: {
      slug: "work-20",
      board: "#E9DBD4",
      colors: ["#101211", "#B23028", "#E3DE6F"],
      claim: "左上的时间与右侧的球拍，构成一条对角线。",
      explanation: "红色斜面从挥拍的人物身后切入黑底，把「18:30」和球拍连起来。左下角的亮黄球点出了挥拍方向。",
      crop: [69, 42, 1.9],
      detail: "黑色球拍与手臂横跨红色斜面",
    },
    title: "运动与能量",
    titleEn: "Active Lifestyle",
    description:
      "将攀登、夜骑与球场瞬间转化为高张力版面，以速度感构图和强对比色彩强化行动召唤。",
    tags: ["运动传播", "生活方式", "活动海报"],
    items: [
      { slug: "work-09", title: "向上没有捷径", width: 510, third: true },
      { slug: "work-16", title: "绕城一圈", width: 512, third: true },
      { slug: "work-20", title: "18:30 · 生活换一局", width: 733, third: true },
    ],
  },
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const count = (n) => String(n).padStart(2, "0");
const thumb = (slug) => `assets/images/${slug}-thumb.webp`;
const original = (slug) => `assets/images/${slug}.webp`;
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const viewer = $(".viewer");
const mobile = matchMedia("(max-width: 760px)");
const allItems = projects.flatMap((project) => project.items.map((item) => ({ ...item, project })));
const itemsFor = (id) => allItems.filter((item) => id === "all" || item.project.id === id);

$$("[data-author]").forEach((el) => el.textContent = config.author);
$$("[data-total]").forEach((el) => el.textContent = allItems.length);
if (config.publicEmail) {
  const contact = $("[data-contact]");
  contact.hidden = false;
  contact.href = `mailto:${config.publicEmail}`;
}

// The displayed cover changes atomically after decode. Browsing the index never pins a cover.
const cover = $(".cover");
const board = $(".board");
const coverRetry = $(".cover-retry");
let pinned = config.defaultCover;
let displayed = pinned;
let requested = pinned;
let coverVersion = 0;
let hoverTimer;

$(".chapters").innerHTML = projects.map(({ number, title, cover, items }) => `
  <button type="button" data-cover="${cover.slug}" aria-pressed="false">
    <span class="number">${number}</span><strong>${title}</strong>
    ${icon("arrow")}<span class="quantity">${count(items.length)}</span>
  </button>
`).join("");

function describeCover(slug) {
  displayed = slug;
  const { title, project } = allItems.find((item) => item.slug === slug);
  board.style.backgroundColor = project.cover.board;
  $(".legend strong").textContent = title;
  $(".swatches").innerHTML = project.cover.colors.map((color) =>
    `<span style="background:${color}"></span>`).join("");
  cover.setAttribute("aria-label", `查看细节：${title}`);
  $$("[data-cover]").forEach((button) => {
    button.classList.toggle("current", button.dataset.cover === displayed);
    button.setAttribute("aria-pressed", button.dataset.cover === pinned);
  });
}

async function showCover(slug, retry = false) {
  clearTimeout(hoverTimer);
  requested = slug;
  const version = ++coverVersion;
  coverRetry.hidden = true;
  cover.removeAttribute("aria-busy");
  if (!retry && displayed === slug && board.querySelector("img")?.naturalWidth) return;
  cover.setAttribute("aria-busy", "true");
  const image = new Image();
  image.src = thumb(slug);
  image.alt = allItems.find((item) => item.slug === slug).title;
  image.className = "incoming";
  try {
    await image.decode();
    if (version !== coverVersion) return;
    board.replaceChildren(image);
    describeCover(slug);
  } catch {
    if (version !== coverVersion) return;
    coverRetry.hidden = false;
  } finally {
    if (version === coverVersion) cover.removeAttribute("aria-busy");
  }
}

describeCover(pinned);
const initialCover = $(".board img");
initialCover.onerror = () => {
  if (coverVersion === 0) coverRetry.hidden = false;
};
if (initialCover.complete && !initialCover.naturalWidth) coverRetry.hidden = false;
coverRetry.onclick = () => showCover(requested, true);
$$("[data-cover]").forEach((button) => {
  const slug = button.dataset.cover;
  button.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || !matchMedia("(hover: hover)").matches) return;
    clearTimeout(hoverTimer);
    if (requested !== slug && cover.hasAttribute("aria-busy")) {
      ++coverVersion;
      cover.removeAttribute("aria-busy");
    }
    hoverTimer = setTimeout(() => showCover(slug), 150);
  });
  button.addEventListener("pointerleave", () => clearTimeout(hoverTimer));
  button.addEventListener("click", () => {
    pinned = slug;
    describeCover(displayed);
    showCover(slug);
  });
});
$(".hero").addEventListener("pointerleave", (event) => {
  if (!viewer.open && event.pointerType === "mouse") showCover(pinned);
});
cover.onclick = () => {
  clearTimeout(hoverTimer);
  const group = projects.find((project) => project.cover.slug === displayed);
  openViewer(displayed, itemsFor(group.id), cover);
};

// Both layouts reuse the same DOM, original order and filter.
const list = $(".project-list");
let filter = "all";
$(".filters").innerHTML = [{ id: "all", filter: "全部" }, ...projects].map((project) => `
  <button type="button" data-filter="${project.id}" aria-pressed="${project.id === filter}">
    <span>${project.id === "lifestyle" ? '生活<span class="long">方式</span>' : project.filter}</span>
    <span class="quantity">${count(itemsFor(project.id).length)}</span>
  </button>
`).join("");

$(".fields").innerHTML = projects.map(({ id, field, number }) =>
  `<a href="#works" data-field="${id}"><span class="number">${number}</span>${field}${icon("open")}</a>`
).join("");

list.innerHTML = projects.map((project) => `
  <article class="project" data-project="${project.id}">
    <header class="project-info">
      <span class="number">${project.number} / ${count(projects.length)}</span>
      <h3>${project.title}</h3>
      <p lang="en">${project.titleEn}</p>
      <p class="description">${project.description}</p>
      <ul>${project.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
    </header>
    <div class="gallery">
      ${project.items.map((item, i) => `
        <div class="piece${item.third ? " third" : ""}">
          <button type="button" class="art-open" data-open-art="${item.slug}"
                  aria-label="查看大图：${item.title}" aria-haspopup="dialog">
            <img width="${item.width}" height="1100" data-src="${thumb(item.slug)}"
                 alt="${item.title}" loading="lazy" decoding="async" />
            <span class="art-meta">${item.title}<span>${project.number}.${count(i + 1)}</span></span>
          </button>
          <button type="button" class="retry" hidden>缩略图加载失败，重试</button>
        </div>`).join("")}
    </div>
  </article>
`).join("");

function loadThumb(image) {
  const retry = image.closest(".piece").querySelector(".retry");
  retry.hidden = true;
  image.onerror = () => retry.hidden = false;
  retry.onclick = () => loadThumb(image);
  image.src = image.dataset.src;
}
if ("IntersectionObserver" in window) {
  const lazy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        loadThumb(entry.target);
        lazy.unobserve(entry.target);
      }
    }
  }, { rootMargin: "60px 0px" });
  $$(".art-open img").forEach((img) => lazy.observe(img));
} else {
  $$(".art-open img").forEach(loadThumb);
}

// Share the row width in proportion to the original thumbnails (all 1100px high).
// Reserve empty slots so an incomplete row keeps the same density.
function fitRows(pieces, columns) {
  for (let i = 0; i < pieces.length;) {
    const slots = columns || (mobile.matches ? (i === 0 ? 1 : 2)
      : pieces[i].classList.contains("third") ? 3 : 2);
    const row = pieces.slice(i, i + slots);
    const widths = row.map((piece) => Number(piece.querySelector("img").getAttribute("width")));
    const total = widths.reduce((a, b) => a + b, 0) * slots / row.length;
    row.forEach((piece, j) => {
      piece.style.setProperty("--share", widths[j] / total);
      piece.style.setProperty("--gaps", slots - 1);
    });
    i += slots;
  }
}

function layoutGallery() {
  if (list.dataset.layout === "overview") {
    const columns = Number(getComputedStyle(list).getPropertyValue("--columns"));
    fitRows($$(".project:not([hidden]) .piece"), columns);
  } else {
    $$(".project:not([hidden])").forEach((group) => fitRows([...group.querySelectorAll(".piece")]));
  }
}
layoutGallery();
window.addEventListener("resize", layoutGallery);

function selectFilter(id, layout = list.dataset.layout) {
  filter = id;
  list.dataset.layout = layout;
  $$("[data-mode]").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.mode === layout));
  $$("[data-filter]").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.filter === id));
  $$(".project").forEach((el) => el.hidden = filter !== "all" && el.dataset.project !== filter);
  layoutGallery();
  $("[data-results]").textContent = `共 ${itemsFor(id).length} 件作品`;
}
$$("[data-filter]").forEach((btn) => {
  btn.onclick = () => {
    selectFilter(btn.dataset.filter);
    $("#works").scrollIntoView();
  };
});
$$("[data-mode]").forEach((btn) => {
  btn.onclick = () => {
    selectFilter(filter, btn.dataset.mode);
    $("#works").scrollIntoView();
  };
});
$(".browse").onclick = () => selectFilter("all", "overview");
$$("[data-field]").forEach((link) => link.onclick = () => selectFilter(link.dataset.field));
list.addEventListener("click", (event) => {
  const opener = event.target.closest("[data-open-art]");
  if (opener) openViewer(opener.dataset.openArt, itemsFor(filter), opener);
});

// Navigation and sharing
const menu = $(".menu-toggle");
const nav = $("#site-nav");
function setMenu(open) {
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
  nav.classList.toggle("open", open);
}
menu.onclick = () => setMenu(!nav.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".site-header")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
mobile.addEventListener("change", () => setMenu(false));
function updateNavigation() {
  const line = $(".site-header").offsetHeight + 4;
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const anchor = bottom || $("#profile").getBoundingClientRect().top < line ? "#profile"
    : $("#works").getBoundingClientRect().top < line ? "#works" : "#top";
  nav.querySelectorAll("a").forEach((link) => {
    if (link.hash === anchor) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

let copyTimer;
$("[data-copy]").onclick = async () => {
  const url = $('meta[property="og:url"]').content;
  const label = $("[data-copy] span");
  const input = $(".actions input");
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText(url);
    label.textContent = "已复制链接";
    input.hidden = true;
  } catch {
    input.hidden = false;
    input.value = url;
    input.select();
    label.textContent = document.execCommand("copy") ? "已复制链接" : "请手动复制链接";
    input.hidden = label.textContent === "已复制链接";
  }
  copyTimer = setTimeout(() => label.textContent = "复制作品集链接", 2600);
};

// Freeze a queue for the lifetime of each dialog, independent of the cover and index.
const stage = $(".viewer-stage");
const zoom = $("[data-zoom]");
const observe = $("[data-observe]");
const note = $(".observation");
const crop = $(".crop");
const retryFull = $(".viewer-stage .retry");
const loadStatus = $(".load-status");
let queue = [];
let index = 0;
let opener;
let scrollTop;
let imageVersion = 0;
let showNote;
let scale = 1;
let panX = 0;
let panY = 0;
let gesture;

function openViewer(slug, items, source) {
  queue = items;
  index = queue.findIndex((item) => item.slug === slug);
  opener = source;
  scrollTop = window.scrollY;
  showNote = !mobile.matches;
  document.documentElement.classList.add("locked");
  viewer.showModal();
  renderPage();
}

function closeViewer() {
  ++imageVersion;
  viewer.close();
  document.documentElement.classList.remove("locked");
  stage.querySelector("img").removeAttribute("src");
  crop.replaceChildren();
  opener.focus({ preventScroll: true });
  window.scrollTo(0, scrollTop);
}

function renderPage() {
  const item = queue[index];
  const { project } = item;
  const hasNote = item.slug === project.cover.slug;
  setScale(1);
  $("#viewer-title").textContent = item.title;
  $("[data-viewer-index]").textContent = `${count(index + 1)} / ${count(queue.length)}`;
  $(".viewer-caption").textContent = `${project.title}　/　概念设计`;
  // Keep keyboard focus inside the modal when the next page has no observation.
  if (!hasNote && document.activeElement === observe) zoom.focus({ preventScroll: true });
  observe.hidden = !hasNote;
  note.hidden = !hasNote || !showNote;
  observe.setAttribute("aria-expanded", !note.hidden);
  crop.replaceChildren();
  if (hasNote) {
    const data = project.cover;
    $(".observation h3").textContent = data.claim;
    $(".observation p").textContent = data.explanation;
    const [x, y, factor] = data.crop;
    // Percentages locate a point in the same poster, centered in a clipped window.
    crop.style.setProperty("--x", `${-x}%`);
    crop.style.setProperty("--y", `${-y}%`);
    crop.style.setProperty("--width", `${factor * 100}%`);
  }
  const preview = new Image();
  preview.src = thumb(item.slug);
  preview.alt = item.title;
  preview.draggable = false;
  preview.dataset.viewerImage = "";
  stage.querySelector("img").replaceWith(preview);
  loadFull(item);
}

async function loadFull(item) {
  const version = ++imageVersion;
  const image = new Image();
  if (document.activeElement === retryFull) zoom.focus({ preventScroll: true });
  retryFull.hidden = true;
  loadStatus.textContent = "正在加载高清图";
  image.src = original(item.slug);
  image.alt = item.title;
  image.draggable = false;
  image.dataset.viewerImage = "";
  try {
    await image.decode();
    if (version !== imageVersion) return;
    stage.querySelector("img").replaceWith(image);
    if (!observe.hidden) {
      const detail = image.cloneNode();
      detail.removeAttribute("data-viewer-image");
      detail.alt = item.project.cover.detail;
      crop.replaceChildren(detail);
    }
    pan(panX, panY);
  } catch {
    if (version === imageVersion) retryFull.hidden = false;
  } finally {
    if (version === imageVersion) loadStatus.textContent = "";
  }
}

function moveViewer(delta) {
  index = (index + delta + queue.length) % queue.length;
  renderPage();
}

retryFull.onclick = () => loadFull(queue[index]);
$("[data-viewer-close]").onclick = closeViewer;
$("[data-viewer-prev]").onclick = () => moveViewer(-1);
$("[data-viewer-next]").onclick = () => moveViewer(1);
viewer.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeViewer();
});
observe.onclick = () => {
  showNote = !showNote;
  note.hidden = !showNote;
  observe.setAttribute("aria-expanded", showNote);
  setScale(1);
};

function pan(x, y) {
  const image = stage.querySelector("img");
  const { clientWidth: w, clientHeight: h } = stage;
  const fit = Math.min(w / image.naturalWidth, h / image.naturalHeight);
  const bound = (position, excess) => {
    const limit = Math.max(0, excess / 2);
    return Math.max(-limit, Math.min(limit, position));
  };
  panX = image.naturalWidth ? bound(x, image.naturalWidth * fit * scale - w) : 0;
  panY = image.naturalHeight ? bound(y, image.naturalHeight * fit * scale - h) : 0;
  image.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
}

function setScale(value) {
  gesture = null;
  scale = value;
  const enlarged = value > 1;
  stage.classList.toggle("zoomed", enlarged);
  zoom.setAttribute("aria-pressed", enlarged);
  zoom.querySelector("span").textContent = enlarged ? "复位" : "查看细节";
  pan(0, 0);
}

zoom.onclick = () => setScale(scale === 1 ? 2.5 : 1);
window.addEventListener("resize", () => {
  if (viewer.open) pan(panX, panY);
});
viewer.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const dx = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
  const dy = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
  if (scale > 1 && event.shiftKey && (dx || dy)) {
    event.preventDefault();
    pan(panX - dx * 64, panY - dy * 64);
  } else if (dx) {
    event.preventDefault();
    moveViewer(dx);
  }
});

// A second pointer, a vertical scroll or a browser pinch cancels a pending swipe.
viewer.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary) gesture = null;
}, true);
stage.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
  if (scale === 1 && event.pointerType === "mouse") return;
  stage.setPointerCapture(event.pointerId);
  gesture = {
    id: event.pointerId, x: event.clientX, y: event.clientY, panX, panY,
    canSwipe: scale === 1 && (window.visualViewport?.scale ?? 1) === 1,
  };
});
stage.addEventListener("pointermove", (event) => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  if (scale > 1) pan(gesture.panX + dx, gesture.panY + dy);
  else if (Math.abs(dy) > 24 && Math.abs(dy) > Math.abs(dx)) gesture.canSwipe = false;
});
stage.addEventListener("pointerup", (event) => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  if (gesture.canSwipe && Math.abs(dx) > 55 && Math.abs(dx) > 1.8 * Math.abs(dy)) {
    moveViewer(dx > 0 ? -1 : 1);
  }
  gesture = null;
});
stage.addEventListener("pointercancel", () => gesture = null);
