"use client";

/**
 * 상담신청 폼 — 현재는 화면(UI)만 구현.
 * 제출 시 저장(Supabase)·문자알림(솔라피) 연동은 다음 단계에서 연결 예정.
 */
export default function ContactForm() {
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        alert("현재는 화면(UI) 미리보기 단계입니다. 접수 기능은 곧 연결됩니다.");
      }}
    >
      <div className="field">
        <label htmlFor="name">
          이름<span className="req">*</span>
        </label>
        <input id="name" name="name" type="text" placeholder="성함을 입력해 주세요" required />
      </div>

      <div className="field">
        <label htmlFor="phone">
          연락처<span className="req">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          placeholder="010-0000-0000"
          required
        />
      </div>

      <div className="field">
        <label>관심 시술</label>
        <div className="chips">
          {[
            { v: "shave", l: "삭발디자인" },
            { v: "homme", l: "옴므" },
            { v: "femme", l: "팜므" },
            { v: "unknown", l: "잘 모름" },
          ].map((o, i) => (
            <label className="chip-radio" key={o.v}>
              <input type="radio" name="interest" value={o.v} defaultChecked={i === 0} />
              <span>{o.l}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">문의 내용</label>
        <textarea
          id="message"
          name="message"
          placeholder="현재 상태나 궁금하신 점을 자유롭게 남겨 주세요. 사진 첨부는 상담 시 안내드립니다."
        />
      </div>

      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          개인정보 수집·이용에 동의합니다. (필수) 수집한 정보는 상담 목적에만
          사용되며 목적 달성 후 파기됩니다.{" "}
          <a href="/privacy" target="_blank" rel="noopener noreferrer">
            자세히 보기
          </a>
        </span>
      </label>

      <button type="submit" className="btn btn--gold btn--block">
        상담 신청하기
      </button>
      <p className="form__note">접수 후 영업일 기준 확인하여 순차적으로 연락드립니다.</p>
    </form>
  );
}
