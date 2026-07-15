import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침 | 그레이시티 울산두피문신 직영점",
  robots: { index: false, follow: true },
};

export default function Privacy() {
  return (
    <main className="section" style={{ paddingTop: "120px" }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <a href="/" className="eyebrow" style={{ display: "inline-block" }}>
          ← 홈으로
        </a>
        <h1 className="section-title" style={{ marginTop: 8 }}>
          개인정보처리방침
        </h1>
        <p className="section-lead" style={{ marginBottom: 40 }}>
          그레이시티 울산직영점(이하 “회사”)은 상담 신청 과정에서 수집하는
          개인정보를 아래와 같이 처리합니다.
        </p>

        <div className="doctor__career" style={{ gap: 28 }}>
          <section>
            <h2 className="svc-card__title">1. 수집하는 항목</h2>
            <p className="about__desc">
              이름, 연락처, 관심 시술, 문의 내용. (선택적으로 상담 과정에서
              제출하는 사진)
            </p>
          </section>
          <section>
            <h2 className="svc-card__title">2. 수집 및 이용 목적</h2>
            <p className="about__desc">
              두피문신 시술 상담 및 예약 안내, 문의 응대 목적으로만
              이용합니다.
            </p>
          </section>
          <section>
            <h2 className="svc-card__title">3. 보관 및 파기</h2>
            <p className="about__desc">
              수집 목적이 달성된 후 지체 없이 파기합니다. 관련 법령에 따라
              보관이 필요한 경우 해당 기간 동안만 안전하게 보관합니다.
            </p>
          </section>
          <section>
            <h2 className="svc-card__title">4. 제3자 제공</h2>
            <p className="about__desc">
              회사는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다.
            </p>
          </section>
          <section>
            <h2 className="svc-card__title">5. 문의</h2>
            <p className="about__desc">
              개인정보 관련 문의: 010-9417-3028 · 울산 남구 삼산로277번길 6-18,
              5층
            </p>
          </section>
        </div>

        <p className="form__note" style={{ marginTop: 48, textAlign: "left" }}>
          ※ 본 방침은 초안이며 실제 운영 정책에 맞춰 최종 검토 후 확정됩니다.
        </p>
      </div>
    </main>
  );
}
