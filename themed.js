// Phone helpers for the themed project pages: section bar, short lists, swipe counters, pictures that load on the way.

// The bar names the section on screen and fills up as the page is read
const toc = document.querySelector(".toc");
const heads = [...document.querySelectorAll("section[id] > h2")];
if (toc && heads.length) {
  const name = document.createElement("span");
  name.className = "here";
  toc.querySelector("summary").append(name);
  let waiting = false;
  const read = () => {
    waiting = false;
    const line = innerHeight * .45;
    const now = heads.findLast(h => h.getBoundingClientRect().top < line);
    name.textContent = now ? now.textContent : "";
    toc.style.setProperty("--read", Math.min(1, scrollY / (document.documentElement.scrollHeight - innerHeight)));
  };
  addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(read); } }, { passive: true });
  read();
  document.addEventListener("click", e => { if (!toc.contains(e.target)) toc.open = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") toc.open = false; });
}

// Long lists start with four entries on a phone
for (const list of document.querySelectorAll(".tall tbody, .points")) {
  if (list.children.length < 7) continue;
  const more = document.createElement("button");
  more.className = "more";
  more.type = "button";
  more.textContent = `Show all ${list.children.length}`;
  more.addEventListener("click", () => { list.classList.remove("fold"); more.remove(); });
  list.classList.add("fold");
  (list.closest(".table") ?? list).after(more);
}

// Swipe rows say where you are
for (const row of document.querySelectorAll(".strip, .cards, .ghosts, .letters")) {
  const items = [...row.children], count = document.createElement("p");
  count.className = "count";
  count.setAttribute("aria-hidden", "true");
  const show = () => {
    const left = row.getBoundingClientRect().left + 20, atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    const i = atEnd ? items.length : 1 + items.findLastIndex(x => x.getBoundingClientRect().left <= left + 8);
    count.textContent = `${Math.max(1, i)} / ${items.length}`;
  };
  row.after(count);
  row.addEventListener("scroll", show, { passive: true });
  show();
}

// Pictures wait in small packs (made by bundle.py). A pack is fetched shortly before its pictures come on screen.
const waitingPics = [...document.querySelectorAll("img[data-pic]")];
if (waitingPics.length) {
  const packs = new Map();
  window.pictures = (pack, list) => {
    for (const img of waitingPics) {
      if (img.dataset.pack !== pack) continue;
      img.src = list[img.dataset.pic];
      img.removeAttribute("data-pic");
      const viewer = document.querySelector("dialog.viewer[open] img");
      if (viewer && viewer.alt === img.alt) viewer.src = img.src;
    }
  };
  const fetchPack = img => {
    const pack = img?.dataset.pic && img.dataset.pack;
    if (!pack || packs.has(pack)) return;
    const script = document.createElement("script");
    script.src = `pics/${pack}.js`;
    script.onerror = () => { packs.delete(pack); script.remove(); };
    packs.set(pack, script);
    document.head.append(script);
  };
  const near = new IntersectionObserver(seen => {
    for (const s of seen) if (s.isIntersecting) {
      const i = waitingPics.indexOf(s.target);
      fetchPack(waitingPics[i]);
      fetchPack(waitingPics[i + 1]);
      if (!s.target.dataset.pic) near.unobserve(s.target);
    }
  }, { rootMargin: "1400px 0px" });
  waitingPics.forEach(img => near.observe(img));
  document.addEventListener("keydown", e => {
    const viewer = document.querySelector("dialog.viewer[open] img");
    if (viewer && e.key.startsWith("Arrow")) setTimeout(() => fetchPack(waitingPics.find(img => img.dataset.pic && img.alt === viewer.alt)));
  });
}

/* Titles shrink to the space they have, so a long word never splits over two lines */
const titles = [...document.querySelectorAll("h1, h2, .stats dt")].filter(t => !t.closest(".bar"));
const fit = () => {
  for (const t of titles) { t.style.fontSize = ""; t.style.overflowWrap = "normal"; }
  const sizes = titles.map(t => t.scrollWidth > t.clientWidth + 1 ? parseFloat(getComputedStyle(t).fontSize) * t.clientWidth / t.scrollWidth * .98 : 0);
  titles.forEach((t, i) => { if (sizes[i]) t.style.fontSize = sizes[i] + "px"; });
};
fit();
document.fonts.ready.then(fit);
let fitWidth = innerWidth;
addEventListener("resize", () => { if (innerWidth !== fitWidth) { fitWidth = innerWidth; fit(); } });
