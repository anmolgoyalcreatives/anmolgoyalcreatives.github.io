// Opens a gallery picture full screen. Select it again to zoom as far as it stays sharp; arrow keys move along.
const buttons = [...document.querySelectorAll(".zoom")];
if (buttons.length) {
  const box = document.createElement("dialog");
  box.className = "viewer";
  box.setAttribute("aria-label", "Picture viewer");
  box.innerHTML = '<button type="button">Close</button><img alt=""><p></p>';
  document.body.append(box);
  const img = box.querySelector("img");
  let at = 0;

  function show(i) {
    at = (i + buttons.length) % buttons.length;
    const from = buttons[at].querySelector("img");
    img.src = from.dataset.full || from.src;
    img.alt = from.alt;
    box.querySelector("p").textContent = from.alt;
    box.classList.remove("full");
  }
  // The widest a picture can be before it starts to blur on this screen
  function measure() {
    const sharp = Math.round(img.naturalWidth / devicePixelRatio * 1.25);
    box.style.setProperty("--sharp", Math.max(sharp, 240) + "px");
    box.classList.remove("full", "zooms");
    box.classList.toggle("zooms", sharp > img.offsetWidth * 1.15);
  }
  img.addEventListener("load", measure);
  addEventListener("resize", () => { if (box.open) measure(); });
  buttons.forEach((b, i) => b.addEventListener("click", () => { show(i); box.showModal(); if (img.complete) measure(); }));
  img.addEventListener("click", () => { if (box.classList.contains("zooms")) box.classList.toggle("full"); });
  box.querySelector("button").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(at + 1);
    if (e.key === "ArrowLeft") show(at - 1);
  });
}

// The sky behind the page. The clouds are redrawn when the page gets longer or the screen turns.
if (document.querySelector(".fluff")) {
  const sky = document.querySelector(".fluff");
  let wide = 0, tall = 0;
  new ResizeObserver(() => {
    const w = document.documentElement.clientWidth, h = sky.offsetHeight;
    if (w === wide && Math.abs(h - tall) < 200) return;
    wide = w; tall = h;
    fillSky(sky, w);
  }).observe(sky);
}
// A link in "On this page" closes the list before it moves
document.querySelector(".toc ol")?.addEventListener("click", e => { if (e.target.closest("a")) e.currentTarget.parentElement.open = false; });
