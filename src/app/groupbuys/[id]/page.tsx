import Link from "next/link";
import { notFound } from "next/navigation";
import CountdownTimer from "@/components/CountdownTimer";
import OrderFeed from "@/components/OrderFeed";
import QuantityStepper from "@/components/QuantityStepper";
import { getProductById, activeGroupbuys } from "@/lib/mockData";

export function generateStaticParams() {
  return activeGroupbuys.map((g) => ({ id: g.id }));
}

export default function GroupbuyDetailPage({
  params
}: {
  params: { id: string };
}) {
  const item = getProductById(params.id);
  if (!item) notFound();

  const HERO_PALETTES = [
    { bg: "#FFE9B3", ink: "#7A5B00" },
    { bg: "#E0F2E6", ink: "#1E7A3C" },
    { bg: "#FFD9CF", ink: "#B33B1E" },
    { bg: "#D9E8FF", ink: "#2E4EB5" },
    { bg: "#F2E3FF", ink: "#6B3AB5" }
  ];

  return (
    <main className="pb-24">
      {/* 서브 헤더 */}
      <header className="sticky top-0 z-30 bg-white border-b border-line">
        <div className="flex items-center justify-between h-14 px-4">
          <Link
            href="/"
            aria-label="뒤로가기"
            className="w-10 h-10 flex items-center justify-center -ml-2"
          >
            <span className="text-2xl leading-none">←</span>
          </Link>
          <h1 className="text-[15px] font-semibold text-ink">공구 상세</h1>
          <span className="w-10" aria-hidden />
        </div>
      </header>

      {/* 실시간 주문 피드 */}
      <OrderFeed initial={item.recentOrder} />

      {/* 히어로 이미지 */}
      <div
        className="aspect-square flex items-center justify-center"
        style={{ background: "#F7E8C9" }}
      >
        <span
          className="text-[140px] leading-none"
          style={{ color: "#7A5B00" }}
          aria-hidden
        >
          {item.thumbnail}
        </span>
      </div>

      {/* 상품명 + 타이머 */}
      <section className="px-4 pt-4 pb-3 bg-white border-b border-line">
        <h2 className="text-[18px] font-bold text-ink leading-snug">
          {item.title}
        </h2>
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <CountdownTimer endsInHours={item.endsInHours} />
          <span className="inline-flex items-center gap-1 rounded-chip px-2.5 py-1 text-[12px] text-ink-soft bg-surface-card border border-line">
            📦 픽업일: {item.pickupStart} ~ {item.pickupEnd}
          </span>
        </div>
      </section>

      {/* 옵션 섹션 */}
      <section className="bg-white border-b-[10px] border-surface-section">
        <p className="px-4 pt-4 text-[12px] text-danger-red font-medium">
          {item.warning}
        </p>
        <ul className="px-4 pb-4 pt-2 divide-y divide-line">
          {item.options.map((o, i) => (
            <li
              key={i}
              className="flex items-center justify-between py-3 gap-3"
            >
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-ink">{o.label}</p>
                <p className="text-[14px] text-ink-soft mt-0.5">
                  {o.price.toLocaleString("ko-KR")}원
                </p>
              </div>
              <QuantityStepper />
            </li>
          ))}
        </ul>
      </section>

      {/* 상세 이미지 시퀀스 */}
      <section className="bg-white">
        <p className="px-4 pt-4 pb-3 text-[12px] text-ink-muted">
          이미지 클릭시 상세보기 가능합니다.
        </p>
        <div className="flex flex-col">
          {item.images.map((img, i) => {
            const p = HERO_PALETTES[i % HERO_PALETTES.length];
            return (
              <div
                key={i}
                className="aspect-[4/3] flex items-center justify-center relative"
                style={{ background: p.bg }}
              >
                <span
                  className="text-[96px] leading-none"
                  style={{ color: p.ink }}
                  aria-hidden
                >
                  {img}
                </span>
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-chip text-[10px] font-semibold bg-white/90 text-ink-soft">
                  ✅ 호랑마켓 오늘의 공구!
                </span>
                <span className="absolute bottom-2 right-3 text-[10px] text-ink-muted bg-white/70 px-1.5 py-0.5 rounded">
                  image-{i}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 하단 고정 CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-app bg-white border-t border-line px-4 py-3 z-40">
        <button
          type="button"
          className="w-full h-12 rounded-card bg-brand-green text-white text-[16px] font-medium shadow-cta flex items-center justify-center gap-2"
        >
          <span aria-hidden>🛒</span>
          주문하기
        </button>
      </div>
    </main>
  );
}
