import { IconChat } from "./Icons";

const NAV = [
  { href: "#smp", label: "SMP란" },
  { href: "#services", label: "시술 소개" },
  { href: "#gallery", label: "전후 갤러리" },
  { href: "#doctor", label: "원장 소개" },
  { href: "#process", label: "시술 과정" },
  { href: "#location", label: "오시는 길" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="brand" aria-label="그레이시티 울산두피문신 직영점">
          <span className="brand__mark">
            GRAY<b>CITY</b>
          </span>
          <span className="brand__sub">울산직영점</span>
        </a>

        <nav className="nav" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn--gold header__cta">
          <IconChat /> 상담 신청
        </a>
      </div>
    </header>
  );
}
