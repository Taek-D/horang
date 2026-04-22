import Link from "next/link";

export default function CategoryPlaceholderPage({
  params
}: {
  params: { slug: string };
}) {
  return (
    <main className="pb-20 min-h-[100dvh]">
      <header className="sticky top-0 z-30 bg-white border-b border-line">
        <div className="flex items-center justify-between h-14 px-4">
          <Link
            href="/"
            aria-label="뒤로가기"
            className="w-10 h-10 flex items-center justify-center -ml-2"
          >
            <span className="text-2xl leading-none">←</span>
          </Link>
          <h1 className="text-[15px] font-semibold text-ink">{params.slug}</h1>
          <span className="w-10" aria-hidden />
        </div>
      </header>

      <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <span className="text-[64px]" aria-hidden>
          🛍️
        </span>
        <h2 className="mt-4 text-[18px] font-bold text-ink">
          곧 만나요!
        </h2>
        <p className="mt-2 text-[13px] text-ink-muted leading-relaxed">
          해당 카테고리는 현재 준비 중입니다.
          <br />
          조금만 기다려 주세요.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center h-10 px-5 rounded-card bg-brand-green text-white text-[14px] font-medium shadow-cta"
        >
          홈으로
        </Link>
      </div>
    </main>
  );
}
