# 호랑마켓 (Horang Market)

다이클로 공동구매 페이지(`shop.daiclo.com/olympicpf/groupbuys`)의 UI/UX를 참고해 구현한 **모바일 퍼스트 공동구매 프론트엔드 클론**입니다.
브랜드명은 "호랑마켓"으로 재구성했습니다.

## 기술 스택

- **Next.js 14** (App Router, SSG)
- **TypeScript**
- **Tailwind CSS** + CSS 변수 기반 디자인 토큰
- **Pretendard** Variable Font (jsdelivr CDN)
- 모바일 퍼스트 (`max-width: 480px`)

## 주요 화면

### 메인 (`/`)
- 헤더(☰ / 타이틀 / 로고+지점명)
- 프로모션 배너 슬라이더 (자동 롤링)
- 카테고리 원형 아이콘 5개
- 공지 롤링 스트립
- "🛒 오늘의 공구" · "🚛 빠른입고 픽업" 가로 스크롤 카드 리스트
- "🔥 진행 중인 공구" 세로 카드 (실시간 주문 피드 + 옵션 스테퍼)
- "💬 호랑마켓 고객 후기" + 검색창
- "✨ 추천 서비스"
- 푸터 (사업자 정보)

### 상세 (`/groupbuys/[id]`)
- 서브 헤더 (뒤로가기)
- 실시간 주문 피드 (연초록 바, 자동 롤링)
- 히어로 이미지
- 상품명 + **빨간 캡슐 카운트다운 타이머** (초 단위 갱신, hydration-safe)
- 회색 캡슐 픽업일 뱃지
- 🚨 희소성 경고 + 옵션 행 리스트 (원형 수량 스테퍼)
- 세로 스크롤 상품 이미지 시퀀스
- **하단 고정 CTA** "🛒 주문하기" (브랜드 그린 + 글로우)

## 디자인 토큰

| 토큰 | 값 |
|---|---|
| 브랜드 그린 | `#3AA55D` |
| 마감 레드 | `#FF6767` |
| 기본 텍스트 | `#26262C` |
| 보조 텍스트 | `#474653` · `#6B6A7B` |
| 보더 | `#E4E4E8` |
| 카드 라운드 | `12px` |
| 캡슐 라운드 | `9999px` |
| CTA shadow | `0 6px 12px rgba(58, 165, 93, 0.25)` |

## 시작하기

```bash
npm install
npm run dev
# http://localhost:3000 으로 접속
```

프로덕션 빌드:

```bash
npm run build
npm run start
```

## 파일 구조

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                       # 메인
│   ├── icon.svg                       # 파비콘
│   ├── reviews/page.tsx
│   └── groupbuys/
│       ├── [id]/page.tsx              # 상세
│       └── category/[slug]/page.tsx   # 카테고리 플레이스홀더
├── components/
│   ├── Header.tsx
│   ├── CategoryNav.tsx
│   ├── NoticeStrip.tsx
│   ├── SectionHeader.tsx
│   ├── PromoBanner.tsx
│   ├── ProductCard.tsx
│   ├── ActiveGroupbuyCard.tsx
│   ├── ReviewCard.tsx
│   ├── CountdownTimer.tsx             # hydration-safe 실시간 타이머
│   ├── OrderFeed.tsx                  # 실시간 주문 피드 (자동 순환)
│   └── QuantityStepper.tsx            # 0일 때 + 버튼 그린 채움
└── lib/
    └── mockData.ts
```

## 구현 특이사항

- **Hydration 안전 타이머**: `useState(null)` 초기값 + `useEffect` 마운트 후 계산 + `suppressHydrationWarning` 으로 SSR/CSR 불일치 방지
- **모바일 퍼스트**: `.app-shell` 480px 컨테이너를 데스크탑에서도 중앙 정렬
- **하단 고정 CTA**: `fixed + max-w-app + left-1/2 -translate-x-1/2` 조합으로 모바일 래퍼 폭에 맞게 정렬
- **가로 스크롤**: `overflow-x-auto + scrollbar-hide` 유틸 클래스로 네이티브 모바일 감성

## 크레딧 & 면책

레퍼런스: [다이클로 공동구매 올림픽파크포레온점](https://shop.daiclo.com/olympicpf/groupbuys) UI/UX
본 레포는 학습/포트폴리오 목적의 UI 클론이며, 실제 서비스나 상업용이 아닙니다.
