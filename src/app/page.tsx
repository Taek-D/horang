import Header from "@/components/Header";
import CategoryNav from "@/components/CategoryNav";
import NoticeStrip from "@/components/NoticeStrip";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import ActiveGroupbuyCard from "@/components/ActiveGroupbuyCard";
import ReviewCard from "@/components/ReviewCard";
import PromoBanner from "@/components/PromoBanner";
import { products, activeGroupbuys, reviews, recommended } from "@/lib/mockData";

export default function Home() {
  const today = products.filter((p) => p.section === "today");
  const pickup = products.filter((p) => p.section === "pickup");

  return (
    <main className="pb-20">
      <Header title="오늘의 공구" />
      <PromoBanner />
      <CategoryNav />
      <NoticeStrip />

      {/* 오늘의 공구 */}
      <section>
        <SectionHeader
          emoji="🛒"
          title="오늘의 공구"
          subtitle="매일 오전 10시, 새로운 공구가 열려요"
          moreHref="/groupbuys/category/today"
        />
        <div className="drag-row flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-2">
          {today.map((p) => (
            <ProductCard key={p.id} item={p} />
          ))}
        </div>
      </section>

      {/* 빠른입고 픽업 */}
      <section>
        <SectionHeader
          emoji="🚛"
          title="빠른입고 픽업"
          subtitle="오늘 주문, 내일~모레 도착"
          moreHref="/groupbuys/category/pickup"
        />
        <div className="drag-row flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-2">
          {pickup.map((p) => (
            <ProductCard key={p.id} item={p} />
          ))}
        </div>
      </section>

      {/* 진행 중인 공구 */}
      <section className="bg-surface-section mt-4 pb-6">
        <SectionHeader
          emoji="🔥"
          title="진행 중인 공구"
          subtitle="지금 이 순간 참여가 몰리고 있어요"
        />
        <div className="flex flex-col gap-3 px-4">
          {activeGroupbuys.map((g) => (
            <ActiveGroupbuyCard key={g.id} item={g} />
          ))}
        </div>
      </section>

      {/* 고객 후기 */}
      <section>
        <SectionHeader
          emoji="💬"
          title="호랑마켓 고객 후기"
          subtitle="실제 참여자들의 리얼 후기"
          moreHref="/reviews"
        />
        <div className="drag-row flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-3">
          {reviews.map((r) => (
            <ReviewCard key={r.id} item={r} />
          ))}
        </div>
        <div className="px-4 pt-1 pb-4">
          <div className="flex items-center gap-2 rounded-card border border-line bg-surface-card px-3 h-11">
            <span aria-hidden>🔍</span>
            <input
              className="flex-1 bg-transparent outline-none text-[13px] placeholder:text-ink-disabled"
              placeholder="공구 리뷰 검색"
              aria-label="공구 리뷰 검색"
            />
          </div>
        </div>
      </section>

      {/* 추천 서비스 */}
      <section>
        <SectionHeader
          emoji="✨"
          title="추천 서비스"
          subtitle="호랑마켓가 엄선한 특가"
        />
        <div className="drag-row flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-4">
          {recommended.map((r) => (
            <div
              key={r.id}
              className="w-[220px] shrink-0 rounded-card border border-line overflow-hidden bg-white"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-[#EEF2FF] to-[#DBE4FF] flex items-center justify-center text-[56px]">
                {r.emoji}
              </div>
              <div className="p-3">
                <p className="text-[13px] font-semibold text-ink leading-snug">
                  {r.title}
                </p>
                <p className="text-[11px] text-ink-muted mt-1">{r.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-6 px-4 py-6 bg-surface-section border-t border-line">
        <p className="text-[12px] font-semibold text-ink">
          주식회사 클로버브릿지
        </p>
        <dl className="mt-2 grid grid-cols-[60px_1fr] gap-y-1 text-[11px] text-ink-muted">
          <dt>사업자</dt>
          <dd>000-00-00000</dd>
          <dt>대표</dt>
          <dd>홍길동</dd>
          <dt>주소</dt>
          <dd>서울특별시 송파구 올림픽로 000 포레온점</dd>
          <dt>고객센터</dt>
          <dd>1588-0000 (평일 10:00 ~ 18:00)</dd>
        </dl>
        <div className="mt-4 flex gap-3 text-[11px] text-ink-soft">
          <a href="#">개인정보처리방침</a>
          <span className="text-line">|</span>
          <a href="#">이용약관</a>
        </div>
      </footer>
    </main>
  );
}
