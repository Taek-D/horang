import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "내 가게 공동구매 페이지, 1주일 만에 · 호랑마켓",
  description:
    "사장님 이름으로 나가는 공구 페이지. 카톡 링크 하나로 주문받고, 본사 수수료 0%. 스타터 ₩490,000부터.",
  openGraph: {
    title: "내 가게 공동구매 페이지, 1주일 만에",
    description:
      "사장님 이름으로 나가는 공구 페이지. 카톡 링크 하나로 주문받고, 본사 수수료 0%. 스타터 ₩490,000부터."
  }
};

const KAKAO_OPEN_CHAT = process.env.NEXT_PUBLIC_KAKAO_OPEN_CHAT ?? "#contact";
const DEMO_URL = "/";

type Problem = { icon: string; title: string; body: string };
type Plan = {
  tier: string;
  name: string;
  target: string;
  price: string;
  subPrice?: string;
  items: string[];
  cta: string;
  highlight?: boolean;
};

const problems: Problem[] = [
  {
    icon: "😵‍💫",
    title: "카톡 + 구글폼 = 주문 취합 지옥",
    body: "댓글·DM·폼을 엑셀에 옮겨 담다가 하루가 끝난다."
  },
  {
    icon: "🎭",
    title: "스마트스토어는 공구 감성이 안 나옴",
    body: "'지금 3분이 주문 중' 같은 집단 참여감을 보여줄 UI가 없다."
  },
  {
    icon: "🏢",
    title: "다이클로·올웨이즈는 브랜드 종속 + 수수료",
    body: "가게 이름이 뒤에 숨고, 고객 리스트도 본사 소유, 정산은 늦다."
  }
];

const solutions: Problem[] = [
  {
    icon: "⏱",
    title: "링크 하나로 끝",
    body: "카톡·인스타 스토리에 링크 붙여두면 사장님 할 일은 끝."
  },
  {
    icon: "🔥",
    title: "공구 DNA가 구워진 UI",
    body:
      "실시간 주문 피드 · 카운트다운 타이머 · 수량 스테퍼 · 🚨 희소성 카피까지 기본 장착."
  },
  {
    icon: "🏷️",
    title: "사장님 브랜드, 사장님 고객",
    body: "가게 이름이 맨 앞, 고객 정보는 사장님 손에, 정산은 바로 계좌로."
  }
];

const plans: Plan[] = [
  {
    tier: "🥉",
    name: "스타터",
    target: "처음 공구 페이지를 만드는 사장님",
    price: "₩490,000",
    subPrice: "1회 / 1주 납품",
    items: [
      "페이지 1개 + 상품 10개",
      "30일 무료 수정",
      "도메인 연결 지원",
      "50% 환불 보장 (1주 이내)"
    ],
    cta: "스타터 문의"
  },
  {
    tier: "🥈",
    name: "프로",
    target: "월 2~4회 정기 공구 매장",
    price: "₩990,000 + 월 ₩59,000",
    subPrice: "무제한 페이지 + 카톡 알림",
    items: [
      "무제한 공구 페이지",
      "카카오톡 자동 알림봇",
      "관리자 대시보드",
      "상품 변경 카톡 요청 시 2h 내 반영"
    ],
    cta: "프로 문의",
    highlight: true
  },
  {
    tier: "🥇",
    name: "프랜차이즈",
    target: "2지점 이상 · 본사 통합 관리",
    price: "₩2,900,000~",
    subPrice: "맞춤 협의",
    items: [
      "지점별 독립 페이지",
      "본사 통합 대시보드",
      "가격·재고 일괄 관리",
      "커스텀 개발 협의"
    ],
    cta: "프랜차이즈 문의"
  }
];

const faqs = [
  {
    q: "정말 1주일 안에 나와요?",
    a: "상품 사진과 가격을 주시면 3영업일 안에 초안, 7일 이내 최종본을 드립니다. 피드백은 카톡으로 자유롭게 주시면 돼요."
  },
  {
    q: "카드 결제는 어떻게 받나요?",
    a: "기존에 쓰시던 토스페이먼츠·카카오페이·무통장 입금 방식을 그대로 연결해 드립니다. 저희는 거래 수수료를 받지 않아요 (카드사 수수료는 원래 어디서든 빠지는 비용)."
  },
  {
    q: "관리는 제가 직접 해야 하나요?",
    a: "기본은 사장님이 손대실 일이 없게 운영 대행 수준으로 붙어 드려요. 프로 플랜부턴 직접 관리 가능한 대시보드도 드립니다."
  },
  {
    q: "결과가 안 좋으면요?",
    a: "스타터 플랜은 납품 후 7일 이내에 '안 맞다' 판단되시면 50% 환불해 드립니다. 리스크는 저희가 먼저 집니다."
  }
];

export default function PitchPage() {
  return (
    <main className="pb-28 bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#2E8A4C] to-brand-green text-white px-5 pt-10 pb-12">
        <span className="inline-block bg-white/18 rounded-chip px-3 py-1 text-[12px] font-semibold">
          🛒 호랑마켓 · 공구 솔루션
        </span>
        <h1 className="mt-5 text-[30px] font-extrabold leading-[1.15]">
          내 가게 이름으로 운영하는
          <br />
          공동구매 페이지
        </h1>
        <p className="mt-3 text-[14px] text-white/90 leading-relaxed">
          1주일에 세팅, <b>수수료 0%</b>, 사장님 브랜드 그대로.
          <br />
          카톡에 링크 하나 올리면 주문 취합은 끝입니다.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          <Link
            href={KAKAO_OPEN_CHAT}
            className="h-12 rounded-card bg-white text-brand-green text-[15px] font-bold flex items-center justify-center shadow-cta"
          >
            💬 카톡으로 문의하기
          </Link>
          <Link
            href={DEMO_URL}
            className="h-11 rounded-card bg-white/10 border border-white/30 text-white text-[14px] font-medium flex items-center justify-center"
          >
            📱 실제 데모 둘러보기
          </Link>
        </div>

        <p className="mt-4 text-[11px] text-white/70">
          스타터 ₩490,000부터 · 1주 납품 · 50% 환불 보장
        </p>
      </section>

      {/* Problems */}
      <section className="px-5 pt-10 pb-6">
        <h2 className="text-[20px] font-extrabold text-ink leading-tight">
          지금 공구 운영,
          <br />
          이런 장면 익숙하시죠?
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {problems.map((p) => (
            <li
              key={p.title}
              className="flex gap-3 p-4 rounded-card border border-line bg-surface-card"
            >
              <span aria-hidden className="text-[24px] leading-none">
                {p.icon}
              </span>
              <div>
                <p className="text-[14px] font-bold text-ink">{p.title}</p>
                <p className="mt-1 text-[12px] text-ink-muted leading-relaxed">
                  {p.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Solutions */}
      <section className="px-5 pt-4 pb-8 bg-surface-section">
        <h2 className="text-[20px] font-extrabold text-ink leading-tight pt-6">
          호랑마켓 페이지는
          <br />
          이렇게 해결해요.
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {solutions.map((s) => (
            <li
              key={s.title}
              className="flex gap-3 p-4 rounded-card border border-line bg-white"
            >
              <span aria-hidden className="text-[24px] leading-none">
                {s.icon}
              </span>
              <div>
                <p className="text-[14px] font-bold text-brand-green">
                  {s.title}
                </p>
                <p className="mt-1 text-[12px] text-ink-soft leading-relaxed">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Live demo preview */}
      <section className="px-5 pt-10 pb-6">
        <h2 className="text-[20px] font-extrabold text-ink leading-tight">
          실제 페이지를 만져보세요.
        </h2>
        <p className="mt-2 text-[13px] text-ink-muted">
          사장님 단골이 이런 화면을 보게 됩니다.
        </p>
        <Link
          href={DEMO_URL}
          className="mt-4 block rounded-card overflow-hidden border border-line bg-white"
        >
          <div className="aspect-[9/14] bg-gradient-to-br from-[#FFE9B3] to-[#FFD9CF] relative">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-ink">
              <span className="text-[72px]" aria-hidden>
                🥩
              </span>
              <div className="px-3 py-1 bg-white/90 rounded-chip text-[11px] font-semibold text-ink-soft">
                ⏱ 주문 마감까지 17:29:37
              </div>
              <p className="text-[13px] font-semibold">
                [동방생고기] 간장삼겹살 & 파절이세트
              </p>
              <div className="px-2.5 py-1 rounded-chip text-[11px] bg-brand-green text-white">
                🛒 주문하기
              </div>
            </div>
            <span className="absolute top-3 left-3 px-2 py-0.5 rounded-chip text-[10px] font-semibold bg-white/90 text-ink-soft">
              ✅ 호랑마켓 오늘의 공구!
            </span>
          </div>
          <div className="px-4 py-3 flex items-center justify-between">
            <span className="text-[13px] text-ink-soft">
              👆 탭해서 실제 화면으로
            </span>
            <span className="text-[13px] text-brand-green font-bold">
              데모 열기 →
            </span>
          </div>
        </Link>
      </section>

      {/* Pricing */}
      <section className="px-5 pt-10 pb-8 bg-surface-section">
        <h2 className="text-[20px] font-extrabold text-ink leading-tight pt-6">
          딱 필요한 만큼만
          <br />
          내시면 됩니다.
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {plans.map((p) => (
            <li
              key={p.name}
              className={
                p.highlight
                  ? "rounded-card p-5 border-2 border-brand-green bg-white shadow-cta relative"
                  : "rounded-card p-5 border border-line bg-white"
              }
            >
              {p.highlight && (
                <span className="absolute -top-3 left-5 px-2 py-0.5 rounded-chip text-[11px] font-bold bg-brand-green text-white">
                  가장 인기
                </span>
              )}
              <div className="flex items-center gap-2">
                <span className="text-[18px]" aria-hidden>
                  {p.tier}
                </span>
                <h3 className="text-[16px] font-extrabold text-ink">
                  {p.name}
                </h3>
              </div>
              <p className="mt-1 text-[12px] text-ink-muted">{p.target}</p>
              <p className="mt-3 text-[22px] font-extrabold text-ink">
                {p.price}
              </p>
              {p.subPrice && (
                <p className="text-[11px] text-ink-muted">{p.subPrice}</p>
              )}
              <ul className="mt-3 flex flex-col gap-1.5">
                {p.items.map((it) => (
                  <li
                    key={it}
                    className="text-[13px] text-ink-soft flex gap-2"
                  >
                    <span className="text-brand-green" aria-hidden>
                      ✓
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <Link
                href={KAKAO_OPEN_CHAT}
                className={
                  p.highlight
                    ? "mt-4 h-11 rounded-card bg-brand-green text-white text-[14px] font-bold flex items-center justify-center"
                    : "mt-4 h-11 rounded-card bg-surface-card border border-line text-ink text-[14px] font-semibold flex items-center justify-center"
                }
              >
                {p.cta}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="px-5 pt-10 pb-8">
        <h2 className="text-[20px] font-extrabold text-ink leading-tight">
          자주 묻는 질문
        </h2>
        <ul className="mt-5 flex flex-col gap-3">
          {faqs.map((f) => (
            <li
              key={f.q}
              className="rounded-card p-4 border border-line bg-white"
            >
              <p className="text-[14px] font-bold text-ink">Q. {f.q}</p>
              <p className="mt-1.5 text-[13px] text-ink-soft leading-relaxed">
                {f.a}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-10 bg-brand-green text-white text-center">
        <h2 className="text-[22px] font-extrabold leading-tight">
          카톡 한 줄이면
          <br />
          1주일 뒤 공구 페이지가 켜져요.
        </h2>
        <p className="mt-3 text-[13px] text-white/90">
          지금 상담하면 이번 주 초안까지 가능합니다.
        </p>
        <Link
          href={KAKAO_OPEN_CHAT}
          className="mt-6 inline-flex items-center justify-center h-12 px-8 rounded-card bg-white text-brand-green text-[15px] font-bold shadow-cta"
        >
          💬 카톡으로 문의하기
        </Link>
        <p className="mt-3 text-[11px] text-white/70">
          평일 10:00~19:00 · 1영업일 이내 답장
        </p>
      </section>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-app bg-white border-t border-line px-4 py-3 z-40">
        <Link
          href={KAKAO_OPEN_CHAT}
          className="w-full h-12 rounded-card bg-brand-green text-white text-[15px] font-bold flex items-center justify-center gap-2 shadow-cta"
        >
          💬 카톡 상담 · 1주일 세팅 시작하기
        </Link>
      </div>
    </main>
  );
}
