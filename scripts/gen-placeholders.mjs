// Generates temporary placeholder SVG images into /public/images.
// These are stand-ins — replace with real WebP/JPG photos later (same filenames).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "../public/images");
mkdirSync(OUT, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function ph({ w, h, label, sub = "", tone = 0 }) {
  // tone shifts the gradient slightly so placeholders aren't identical
  const a = ["#17171a", "#1c1a17", "#191b1d"][tone % 3];
  const b = ["#0d0d0f", "#100f0d", "#0d0f10"][tone % 3];
  const gold = "#c4a468";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(
    label
  )}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/>
      <stop offset="1" stop-color="${b}"/>
    </linearGradient>
    <pattern id="p" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="26" stroke="${gold}" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#p)"/>
  <rect x="10" y="10" width="${w - 20}" height="${
    h - 20
  }" fill="none" stroke="${gold}" stroke-opacity="0.18" stroke-dasharray="6 8" rx="10"/>
  <g fill="none" stroke="${gold}" stroke-opacity="0.5" stroke-width="1.6" transform="translate(${
    w / 2 - 16
  } ${h / 2 - 30})">
    <rect x="0" y="0" width="32" height="26" rx="3"/>
    <circle cx="16" cy="13" r="6"/>
    <path d="M0 26 L11 15 L20 22 L27 16 L32 20"/>
  </g>
  <text x="50%" y="${
    h / 2 + 16
  }" fill="#e9e5dd" font-family="Pretendard, -apple-system, sans-serif" font-size="${Math.max(
    13,
    Math.round(w / 26)
  )}" font-weight="700" text-anchor="middle">${esc(label)}</text>
  ${
    sub
      ? `<text x="50%" y="${
          h / 2 + 40
        }" fill="#6f6c66" font-family="Pretendard, -apple-system, sans-serif" font-size="${Math.max(
          11,
          Math.round(w / 40)
        )}" text-anchor="middle">${esc(sub)}</text>`
      : ""
  }
</svg>`;
}

const files = [];

// Hero background
files.push([
  "hero-bg.svg",
  ph({ w: 1600, h: 1000, label: "HERO 대표 시술 비주얼", sub: "임시 이미지 · 교체 예정", tone: 1 }),
]);

// Service cards (4:3)
const svc = [
  ["svc-shave.svg", "삭발디자인", "SHAVE DESIGN"],
  ["svc-homme.svg", "옴므디자인", "HOMME"],
  ["svc-femme.svg", "팜므디자인", "FEMME"],
];
svc.forEach(([f, l, s], i) => files.push([f, ph({ w: 800, h: 600, label: l, sub: s, tone: i })]));

// Before & After gallery (1:1) — 3 per type
const types = [
  ["shave", "삭발"],
  ["homme", "옴므"],
  ["femme", "팜므"],
];
types.forEach(([key, ko], ti) => {
  for (let n = 1; n <= 3; n++) {
    files.push([
      `ba-${key}-${n}.svg`,
      ph({ w: 700, h: 700, label: `${ko} 전후 ${n}`, sub: "BEFORE / AFTER", tone: ti }),
    ]);
  }
});

// Doctor profile (3:4)
files.push([
  "doctor.svg",
  ph({ w: 720, h: 960, label: "원장 프로필 사진", sub: "이안(IAN) 원장 · 교체 예정", tone: 2 }),
]);

// OG image (1200x630)
files.push([
  "og-image.svg",
  ph({ w: 1200, h: 630, label: "그레이시티 울산두피문신 직영점", sub: "울산두피문신 · SMP", tone: 1 }),
]);

for (const [name, svg] of files) {
  writeFileSync(resolve(OUT, name), svg, "utf8");
}
console.log(`Generated ${files.length} placeholder SVGs in public/images`);
