import Link from "next/link";

type Props = {
  emoji: string;
  title: string;
  subtitle?: string;
  moreHref?: string;
};

export default function SectionHeader({
  emoji,
  title,
  subtitle,
  moreHref
}: Props) {
  return (
    <div className="flex items-end justify-between px-4 pt-6 pb-3">
      <div>
        <h2 className="text-[18px] font-bold text-ink leading-tight">
          <span className="mr-1">{emoji}</span>
          {title}
        </h2>
        {subtitle && (
          <p className="text-[12px] text-ink-muted mt-1">{subtitle}</p>
        )}
      </div>
      {moreHref && (
        <Link
          href={moreHref}
          className="text-[12px] text-ink-muted flex items-center gap-0.5"
        >
          더보기 <span aria-hidden>›</span>
        </Link>
      )}
    </div>
  );
}
