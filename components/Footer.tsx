import { IconInstagram, IconBlog, IconYoutube } from "./Icons";

const SOCIALS = [
  {
    href: "https://www.instagram.com/graycity_ulsan_ian",
    label: "인스타그램",
    Icon: IconInstagram,
  },
  { href: "https://blog.naver.com/ian_91", label: "네이버 블로그", Icon: IconBlog },
  {
    href: "https://www.youtube.com/@그레이시티울산이안",
    label: "유튜브",
    Icon: IconYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="brand__mark">
              GRAY<b>CITY</b> <span className="brand__sub">울산직영점</span>
            </span>
            <p>
              울산두피문신(SMP) 전문 직영점. 삭발디자인·옴므·팜므, 이안(IAN)
              원장이 1:1 맞춤 디자인으로 직접 시술합니다.
            </p>
          </div>
          <div className="socials">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            그레이시티 울산직영점 · 울산 남구 삼산로277번길 6-18, 5층 ·
            010-9417-3028
          </span>
          <span>
            <a href="/privacy">개인정보처리방침</a> · © 2026 GRAYCITY ULSAN
          </span>
        </div>
      </div>
    </footer>
  );
}
