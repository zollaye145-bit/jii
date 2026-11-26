import { renderPiece } from "./render.js";
import { GALLERY } from "./gallery-data.js";
import { defaultDesign } from "./catalog.js";
import { esc, studioLink } from "./site.js";

/* Hero: real photos of Jihane's work. */
const hero = document.getElementById("hero-art");
document.querySelector(".swatch-rail")?.remove();
hero.innerHTML = `
  <a href="gallery.html" aria-label="Visit the gallery" style="display:block;position:relative;text-decoration:none">
    <img src="assets/cherry-granny.jpg" alt="Granny-square crochet cardigan in cherry red and cream"
      style="display:block;width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:999px 999px 28px 28px;box-shadow:0 18px 40px rgba(0,0,0,.14)">
    <img src="assets/pebble-pouch.jpg" alt="Cream crochet pouch with a button closure"
      style="position:absolute;left:-4%;bottom:-5%;width:38%;aspect-ratio:3/4;object-fit:cover;border-radius:22px;border:6px solid #F4EFE6;box-shadow:0 12px 28px rgba(0,0,0,.18)">
  </a>`;
hero.style.cursor = "pointer";

/* Featured pieces */
const featured = document.getElementById("featured");
const photoPieces = {
  "cherry-granny": { id: "cherry-granny", title: "Cherry Granny", year: 2026, hours: 40, photo: "assets/cherry-granny.jpg", design: { piece: "cardigan" } },
  "pebble-pouch": { id: "pebble-pouch", title: "Pebble Pouch", year: 2026, hours: 3, photo: "assets/pebble-pouch.jpg", design: { piece: "tote" } },
};
const picks = ["cherry-granny", "first-snow", "pebble-pouch", "little-cherry"].map((id) => photoPieces[id] ?? GALLERY.find((g) => g.id === id)).filter(Boolean);
featured.innerHTML = picks
  .map((g) => {
    const d = { ...defaultDesign(g.design.piece), ...g.design };
    const art = g.photo ? `<img src="${esc(g.photo)}" alt="${esc(g.title)}" loading="lazy">` : renderPiece(d, { title: g.title });
    return `<a href="gallery.html#${esc(g.id)}">
      <div class="frame">${art}</div>
      <div class="placard"><h3>${esc(g.title)}</h3><p class="meta">${g.year}, ${g.hours} hours of work</p></div>
    </a>`;
  })
  .join("");
