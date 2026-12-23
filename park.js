// The rides and clouds used on the home page and the category pages.
// Pictures are in art/. Each ride: id, headline (one or two lines), page, picture width and height.
const areas = [
  ["coaster", ["Visual", "communication"], "visual-communication", 960, 772],
  ["ferris", ["Photography,", "film and media"], "photography-film-media", 839, 960],
  ["carousel", ["Branding"], "branding", 893, 960],
  ["stalls", ["Store design", "and VM"], "store-design", 960, 922],
  ["maze", ["Research"], "research", 960, 908],
  ["bumper", ["UI/UX"], "ui-ux", 960, 916],
  ["games", ["Product"], "product", 909, 960],
  ["haunted", ["3D"], "3d", 892, 960],
];
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

// One ride on the map. It is drawn 200 wide and stands with the front of its cloud at y = 26.
// The edge is the white outline that shows when the cursor reaches the ride (drawn by ride-edges.py).
function island([id, name, page, w, h], i) {
  const high = 200 * h / w;
  return `<a class="island" href="${page}.html" aria-label="${name.join(" ")}"><g class="float" style="animation-delay:${-i * 1.3}s">
    <g class="art"><g class="pop"><image class="edge" href="art/edge-${id}.webp" x="-112" y="${14 - high}" width="224" height="${high + 24}"/><image href="art/ride-${id}.webp" x="-100" y="${26 - high}" width="200" height="${high}"/></g></g></g></a>`;
}
// Its headline, kept apart so no ride can cover another one's name
const headline = ([, name], i) => `<g class="name"><g class="float" style="animation-delay:${-i * 1.3}s">${name.map((t, n) => `<text class="label" dy="${n * 1.02}em">${t}</text>`).join("")}</g></g>`;

// One ride on its own, for lists and page headers
function ridePicture(id) {
  const [, , , w, h] = areas.find(a => a[0] === id);
  return `<img src="art/ride-${id}.webp" width="${w}" height="${h}" alt="">`;
}

// Fluffy clouds behind the glass, repeated down the page: picture, centre x and width in %, distance below the last one in % of the width, mirrored or not
const fluff = [["hills", 88, 118, 34, 0], ["cloud", 2, 62, 62, 0], ["hills", 8, 126, 66, 1], ["cloud", 98, 66, 58, 1], ["hills", 60, 104, 74, 0], ["hills", 100, 130, 82, 1], ["cloud", 8, 70, 40, 1]];
// wide is the width of the page; on a big screen the clouds stop growing at 700
function fillSky(sky, wide) {
  const unit = Math.min(wide, 700) / 100, tall = sky.offsetHeight / unit;
  let y = 0, html = "";
  for (let i = 0; y < tall; i++) {
    const [name, x, w, gap, flip] = fluff[i % fluff.length];
    y += gap * Math.min(1, 1000 / wide);
    html += `<img src="art/${name}.webp" alt="" style="left:${x * wide / 100 - w * unit / 2}px;top:${y * unit}px;width:${w * unit}px;${flip ? "transform:scaleX(-1)" : ""}">`;
  }
  sky.innerHTML = html;
}
