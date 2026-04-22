export default function Header({ title = "오늘의 공구" }: { title?: string }) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-line">
      <div className="flex items-center justify-between h-14 px-4">
        <button
          type="button"
          aria-label="메뉴"
          className="w-10 h-10 flex items-center justify-center -ml-2"
        >
          <span className="text-2xl leading-none text-ink">☰</span>
        </button>

        <h1 className="text-[15px] font-semibold text-ink tracking-tight">
          {title}
        </h1>

        <div className="flex flex-col items-end leading-tight">
          <span className="text-[13px] font-bold text-brand-green tracking-tight">
            호랑마켓
          </span>
          <span className="text-[10px] text-ink-muted">
            올림픽파크포레온점
          </span>
        </div>
      </div>
    </header>
  );
}
