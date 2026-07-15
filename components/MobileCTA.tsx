import { IconPhone } from "./Icons";

export default function MobileCTA() {
  return (
    <div className="mcta" aria-label="빠른 상담">
      <a href="tel:010-9417-3028" className="btn btn--ghost">
        <IconPhone /> 전화
      </a>
      <a href="#contact" className="btn btn--gold">
        상담 신청
      </a>
    </div>
  );
}
