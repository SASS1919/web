"use client";

import { useState } from "react";
import { IconPlay } from "./Icons";

type Type = "all" | "shave" | "homme" | "femme";

const FILTERS: { key: Type; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "shave", label: "삭발디자인" },
  { key: "homme", label: "옴므" },
  { key: "femme", label: "팜므" },
];

const TYPE_KO: Record<Exclude<Type, "all">, string> = {
  shave: "삭발디자인",
  homme: "옴므",
  femme: "팜므",
};

const ITEMS = (["shave", "homme", "femme"] as const).flatMap((t) =>
  [1, 2, 3].map((n) => ({
    type: t,
    src: `/images/ba-${t}-${n}.svg`,
    alt: `울산두피문신 ${TYPE_KO[t]} 시술 전후 사례 ${n}`,
    label: TYPE_KO[t],
  }))
);

export default function Gallery() {
  const [active, setActive] = useState<Type>("all");
  const shown = ITEMS.filter((i) => active === "all" || i.type === active);

  return (
    <section id="gallery" className="section section--alt">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="eyebrow">Before &amp; After</span>
          <h2 className="section-title">
            결과가 <span className="accent">말합니다</span>
          </h2>
          <p className="section-lead">
            그레이시티 울산직영점의 실제 시술 사례입니다. 고객 동의를 받은
            사진만 사용합니다.
          </p>
        </div>

        <div className="gallery__filters reveal" role="tablist" aria-label="시술 유형 필터">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={active === f.key}
              className={`filter-btn${active === f.key ? " is-active" : ""}`}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {shown.map((it) => (
            <figure className="ba-item reveal" key={it.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.src} alt={it.alt} loading="lazy" />
              <figcaption className="ba-item__label">{it.label}</figcaption>
            </figure>
          ))}
        </div>

        {/* 대표 시술 영상 (유튜브 임베드 자리 — 링크 연결 예정) */}
        <div className="gallery__video reveal" role="img" aria-label="대표 시술 영상 임시 자리">
          <div>
            <div className="play">
              <IconPlay />
            </div>
            <p className="video-ph">대표 시술 영상 (YouTube 임베드 예정)</p>
          </div>
        </div>
        <p className="gallery__note">※ 표시된 이미지는 임시 플레이스홀더이며 실제 사례로 교체 예정입니다.</p>
      </div>
    </section>
  );
}
