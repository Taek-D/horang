import type { Review } from "@/lib/mockData";

export default function ReviewCard({ item }: { item: Review }) {
  return (
    <article className="w-[240px] shrink-0 rounded-card border border-line bg-white p-3">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-full bg-surface-section flex items-center justify-center text-[16px]">
          {item.image ?? "🙂"}
        </span>
        <div className="leading-tight">
          <p className="text-[12px] font-semibold text-ink">{item.author}</p>
          <p className="text-[11px] text-ink-muted">{item.product}</p>
        </div>
        <span className="ml-auto text-[11px] text-[#F5A623]">
          {"★".repeat(item.rating)}
          <span className="text-line">{"★".repeat(5 - item.rating)}</span>
        </span>
      </div>
      <p className="mt-2 text-[12px] text-ink-soft leading-snug line-clamp-3">
        {item.text}
      </p>
    </article>
  );
}
