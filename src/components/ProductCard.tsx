import Link from "next/link";
import type { Product } from "@/lib/mockData";

const PALETTES = [
  { bg: "#FFE9B3", ink: "#7A5B00" },
  { bg: "#E0F2E6", ink: "#1E7A3C" },
  { bg: "#FFD9CF", ink: "#B33B1E" },
  { bg: "#D9E8FF", ink: "#2E4EB5" },
  { bg: "#F2E3FF", ink: "#6B3AB5" },
  { bg: "#FFE3F0", ink: "#B5306B" }
];

function pickPalette(id: string) {
  const n = id
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTES[n % PALETTES.length];
}

export default function ProductCard({ item }: { item: Product }) {
  const p = pickPalette(item.id);
  const formattedPrice = item.price.toLocaleString("ko-KR");

  return (
    <Link
      href={`/groupbuys/${item.id}`}
      className="block w-[180px] shrink-0 rounded-card overflow-hidden border border-line bg-white"
    >
      <div
        className="relative aspect-square flex items-center justify-center"
        style={{ background: p.bg }}
      >
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {item.badges.slice(0, 2).map((b, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-chip text-[10px] font-semibold bg-white/90 text-ink-soft whitespace-nowrap"
            >
              {b}
            </span>
          ))}
        </div>

        <span
          className="text-[72px] leading-none"
          style={{ color: p.ink }}
          aria-hidden
        >
          {item.thumbnail}
        </span>

        <div
          className="absolute bottom-2 right-2 px-2 py-1 rounded-chip text-[12px] font-bold text-white"
          style={{ background: "rgba(38,38,44,0.78)" }}
        >
          ₩ {formattedPrice}
        </div>
      </div>

      <div className="px-3 py-3">
        <p className="text-[13px] text-ink leading-snug line-clamp-2 h-[34px]">
          {item.title}
        </p>
        <button
          type="button"
          className="mt-2 w-full h-8 rounded-md bg-surface-section text-[12px] text-ink-muted"
        >
          자세히 보기 ›
        </button>
      </div>
    </Link>
  );
}
