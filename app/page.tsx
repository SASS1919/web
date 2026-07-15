import Header from "@/components/Header";
import ScrollFX from "@/components/ScrollFX";
import Gallery from "@/components/Gallery";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import { IconPhone, IconChat, IconArrow } from "@/components/Icons";

const SERVICES = [
  {
    tag: "SHAVE",
    img: "/images/svc-shave.svg",
    title: "삭발디자인",
    desc: "탈모 중기 이후, 혹은 삭발 스타일을 원하는 분들을 위한 시술. 두상 전체에 균일한 밀도로 작업해 깔끔하고 스타일리시한 삭발 헤어를 완성합니다. 두상 모양·이마 라인·눈썹뼈 위치까지 고려한 1:1 맞춤 디자인.",
  },
  {
    tag: "HOMME",
    img: "/images/svc-homme.svg",
    title: "옴므디자인",
    desc: "탈모 초기~중기 남성을 위한 시술. 헤어라인·사이드라인·네이프라인·정수리 등 모발이 자라는 모든 부위에 작업해 기존 모발과 자연스럽게 어우러지는 풍성함을 연출합니다.",
  },
  {
    tag: "FEMME",
    img: "/images/svc-femme.svg",
    title: "팜므디자인",
    desc: "여성 탈모 고객을 위한 시술. 헤어라인·가르마·정수리 등 비어 보이는 부위를 자연스럽게 채워, 단순한 외적 변화를 넘어 자신감과 삶의 변화를 만들어드립니다.",
  },
];

const CAREER = [
  "현) 그레이시티 울산직영점 대표원장",
  "전) 그레이시티 청주직영점 대표원장",
  "Scalp Micro Pigmentation 자격 수료",
  "그레이시티 스칼프 아카데미 S.M.P 전문가 과정 수료",
  "그레이시티 잠실본사 Starter ~ Finisher 과정 이수",
  "WHITEHOUSE SEOUL HOMME CUT 마스터 과정 수료",
  "ISO17024 국제 SMP 경연 대회 운영위원회 부위원장",
  "K-아트페어 SMP 부문 협력 운영위원장",
  "시사 국제미용 연합회 회장",
];

const WHY = [
  {
    title: "직영점의 기술 표준",
    desc: "잠실본사 Starter부터 Finisher까지 전 과정을 이수한 원장이 본사와 동일한 기술 표준으로 직접 시술합니다.",
  },
  {
    title: "대표원장 직접 시술",
    desc: "상담부터 디자인, 시술, 리터치까지 전 과정을 대표원장이 직접 진행합니다.",
  },
  {
    title: "1:1 맞춤 디자인",
    desc: "두상 모양, 넓이, 이마라인, 눈썹뼈 등 동양인 얼굴 특성을 고려한 개인 최적화 디자인.",
  },
  {
    title: "예약제 프라이빗 시술",
    desc: "다른 고객과 마주치지 않는 1:1 예약제로 운영합니다.",
  },
];

const PROCESS = [
  { title: "상담 및 두피 진단", desc: "두피 상태와 탈모 정도를 함께 확인하고 커버 범위를 상담합니다." },
  { title: "1:1 맞춤 디자인", desc: "두상과 얼굴 특성에 맞춰 헤어라인과 밀도를 설계합니다." },
  { title: "시술", desc: "미세한 점을 쌓아 자연스러운 밀도를 만들어갑니다." },
  { title: "리터치 및 사후관리", desc: "회차를 나눠 밀도를 보강하고 결과를 안정화합니다." },
];

export default function Home() {
  return (
    <>
      <ScrollFX />
      <Header />

      <main id="top">
        {/* ===================== HERO ===================== */}
        <section className="hero">
          <div className="hero__bg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero-bg.svg" alt="울산두피문신 그레이시티 울산직영점 대표 시술 결과" />
          </div>
          <div className="container hero__inner">
            <span className="hero__badge">
              <span className="dot" /> 국내 1위 두피문신 브랜드 · 울산직영점
            </span>
            <h1>
              울산두피문신,
              <br />
              <span className="accent">결과로 증명합니다</span>
            </h1>
            <p className="hero__lead">
              그레이시티 울산직영점 — 국내 1위 두피문신 브랜드의 기술력을
              울산에서. 탈모 고민의 끝, 자신감의 시작.
            </p>
            <div className="hero__actions">
              <a href="#contact" className="btn btn--gold">
                <IconChat /> 상담 신청하기
              </a>
              <a href="tel:010-9417-3028" className="btn btn--ghost">
                <IconPhone /> 전화 상담
              </a>
            </div>
          </div>
          <span className="hero__scroll">SCROLL ↓</span>
        </section>

        {/* ===================== SMP란 ===================== */}
        <section id="smp" className="section">
          <div className="container about__grid">
            <div className="reveal">
              <span className="eyebrow">What is SMP</span>
              <h2 className="section-title">
                두피문신, <span className="accent">SMP</span>란?
              </h2>
              <p className="section-lead">
                미세한 점을 찍어 머리숱이 비어 보이는 부위를 커버하는 기법으로,
                시각적으로 모발이 풍성해 보이게 하는 두피문신입니다. 수술이
                아니기 때문에 회복 기간 부담 없이 즉각적인 변화를 확인할 수
                있습니다.
              </p>
              <div className="about__stats">
                <div className="stat">
                  <div className="stat__num">3~7회</div>
                  <div className="stat__label">시술 회차</div>
                </div>
                <div className="stat">
                  <div className="stat__num">1~3H</div>
                  <div className="stat__label">1회 소요시간</div>
                </div>
                <div className="stat">
                  <div className="stat__num">즉시</div>
                  <div className="stat__label">변화 확인</div>
                </div>
              </div>
            </div>
            <div className="about__card reveal">
              <div className="about__term">Scalp Micro Pigmentation</div>
              <div className="about__termen">두피 미세 색소 착색술</div>
              <p className="about__desc">
                수술·절개 없이 두피에 직접 밀도를 더하는 비수술 방식입니다.
                삭발 스타일부터 기존 모발과의 자연스러운 조화까지, 개인의 두상과
                탈모 상태에 맞춰 설계합니다. 서두르지 않고 회차를 나눠 자연스러운
                결과를 완성합니다.
              </p>
            </div>
          </div>
        </section>

        {/* ===================== 시술 소개 ===================== */}
        <section id="services" className="section section--alt">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Signature Services</span>
              <h2 className="section-title">
                세 가지 <span className="accent">맞춤 디자인</span>
              </h2>
              <p className="section-lead">
                탈모 정도와 원하는 스타일에 따라 삭발디자인·옴므·팜므 중 최적의
                방식을 제안합니다.
              </p>
            </div>
            <div className="services__grid">
              {SERVICES.map((s) => (
                <article className="svc-card reveal" key={s.title}>
                  <div className="svc-card__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.img}
                      alt={`울산두피문신 ${s.title} 시술 전후`}
                      loading="lazy"
                    />
                    <span className="svc-card__tag">{s.tag}</span>
                  </div>
                  <div className="svc-card__body">
                    <h3 className="svc-card__title">{s.title}</h3>
                    <p className="svc-card__desc">{s.desc}</p>
                    <a href="#gallery" className="svc-card__more">
                      전후 사례 보기 <span>→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 갤러리 ===================== */}
        <Gallery />

        {/* ===================== 원장 소개 ===================== */}
        <section id="doctor" className="section">
          <div className="container doctor__grid">
            <div className="doctor__photo reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/doctor.svg" alt="그레이시티 울산직영점 이안(IAN) 원장 프로필" />
            </div>
            <div className="reveal">
              <span className="eyebrow">Scalp Designer</span>
              <h2 className="doctor__name">
                이안<span className="en"> (IAN)</span> 원장
              </h2>
              <p className="doctor__role">그레이시티 울산직영점 대표원장</p>
              <blockquote className="doctor__quote">
                “청주직영점 대표원장을 거쳐 울산직영점을 이끌고 있습니다. 매일
                고객의 변화를 마주하며, 두피문신은 기술 이전에 한 사람의
                자신감을 다시 세우는 일이라 믿습니다.”
              </blockquote>
              <ul className="doctor__career">
                {CAREER.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===================== 선택 이유 ===================== */}
        <section id="why" className="section section--alt">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">Why Graycity Ulsan</span>
              <h2 className="section-title">
                그레이시티 울산을 <span className="accent">선택해야 하는 이유</span>
              </h2>
            </div>
            <div className="why__grid">
              {WHY.map((w, i) => (
                <article className="why-card reveal" key={w.title}>
                  <div className="why-card__no">
                    0{i + 1}
                  </div>
                  <h3 className="why-card__title">{w.title}</h3>
                  <p className="why-card__desc">{w.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 프로세스 ===================== */}
        <section id="process" className="section">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">Process</span>
              <h2 className="section-title">
                시술은 <span className="accent">이렇게</span> 진행됩니다
              </h2>
              <p className="section-lead">
                두피 상태와 커버 범위에 따라 3~7회에 걸쳐 밀도를 쌓아갑니다.
                자연스러운 결과를 위해 서두르지 않습니다.
              </p>
            </div>
            <div className="process__steps">
              {PROCESS.map((p, i) => (
                <div className="step reveal" key={p.title}>
                  <div className="step__no">STEP 0{i + 1}</div>
                  <h3 className="step__title">{p.title}</h3>
                  <p className="step__desc">{p.desc}</p>
                </div>
              ))}
            </div>
            <div className="process__meta reveal">
              <span className="chip">
                시술 회차 <b>3~7회</b>
              </span>
              <span className="chip">
                1회 소요 <b>1~3시간</b>
              </span>
              <span className="chip">
                운영 <b>예약제 1:1</b>
              </span>
            </div>
          </div>
        </section>

        {/* ===================== 오시는 길 ===================== */}
        <section id="location" className="section section--alt">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Location</span>
              <h2 className="section-title">오시는 길</h2>
            </div>
            <div className="location__grid">
              <div className="map-ph reveal" role="img" aria-label="네이버 지도 임베드 자리">
                <span>네이버 지도 임베드 예정<br />울산 남구 삼산로277번길 6-18, 5층</span>
              </div>
              <div className="info-list reveal">
                <div className="info-row">
                  <div className="info-row__k">주소</div>
                  <div className="info-row__v">울산 남구 삼산로277번길 6-18, 5층</div>
                </div>
                <div className="info-row">
                  <div className="info-row__k">영업시간</div>
                  <div className="info-row__v">
                    목·금·토·일 10:00 – 22:00
                    <small>월~수 휴무</small>
                  </div>
                </div>
                <div className="info-row">
                  <div className="info-row__k">주차</div>
                  <div className="info-row__v">인근 공영주차장 이용</div>
                </div>
                <div className="info-row">
                  <div className="info-row__k">전화</div>
                  <div className="info-row__v">
                    <a href="tel:010-9417-3028">010-9417-3028</a>
                    <small>예약제 상담 운영</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 상담 신청 ===================== */}
        <section id="contact" className="section contact">
          <div className="container contact__grid">
            <div className="contact__aside reveal">
              <span className="eyebrow">Consultation</span>
              <h2 className="section-title">
                지금 <span className="accent">고민을 끝내세요</span>
              </h2>
              <p className="section-lead">
                상담은 무료이며, 강요하지 않습니다. 사진 한 장으로 예상 결과와
                비용을 안내받아보세요.
              </p>
              <a href="tel:010-9417-3028" className="contact__phone">
                <IconPhone className="ico" /> 010-9417-3028
              </a>
              <p className="contact__hours">목·금·토·일 10:00 – 22:00 · 예약제 상담</p>
            </div>
            <div className="reveal">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCTA />
    </>
  );
}
