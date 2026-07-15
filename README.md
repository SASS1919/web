# 그레이시티 울산두피문신 직영점 — 홈페이지

울산두피문신(SMP) 그레이시티 울산직영점 원페이지 사이트. 다크톤 프리미엄
무드, 모바일 우선 반응형. (레퍼런스: graycitydaejeon.com)

## 현재 단계: 외관(UI)

- ✅ Next.js(App Router) 원페이지 스크롤 · 모바일 우선 반응형
- ✅ 9개 섹션: Hero / SMP란 / 시술 소개 / 전후 갤러리 / 원장 소개 / 선택 이유 / 시술 과정 / 오시는 길 / 상담 신청
- ✅ 모바일 하단 고정 CTA 바 (전화 / 상담 신청)
- ✅ SEO 스캐폴딩: 메타태그·OG·LocalBusiness 스키마·robots·sitemap
- ✅ 상담 폼은 **화면(UI)만** 구현 (저장·문자 미연결)
- ✅ 사진은 임시 플레이스홀더 SVG (`public/images/`, 나중에 교체)

## 아직 미연결 (다음 단계)

- 상담 폼 → Supabase 저장 + 솔라피(Solapi) 문자 알림
- `/admin` 관리자 페이지
- 실제 시술/프로필 사진, 네이버 지도·유튜브 임베드
- 검색엔진 인증 코드(구글/네이버) 실제 값 교체, Vercel 배포

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
```

## 플레이스홀더 이미지 교체

`public/images/`의 SVG를 동일한 파일명의 실제 이미지(WebP/JPG 권장)로
교체하면 됩니다. 예: `hero-bg.svg`, `svc-shave.svg`, `ba-shave-1.svg`,
`doctor.svg`, `og-image.svg` 등. 필요 시 코드의 확장자만 맞춰 주세요.

## 구조

```
app/
  layout.tsx      # 메타태그 · LocalBusiness 스키마 · Pretendard
  page.tsx        # 원페이지 (전 섹션)
  globals.css     # 디자인 시스템 (다크톤 프리미엄)
  privacy/        # 개인정보처리방침 (초안)
  robots.ts, sitemap.ts
components/        # Header, Gallery, ContactForm, Footer, MobileCTA ...
scripts/gen-placeholders.mjs   # 플레이스홀더 SVG 생성기
```
