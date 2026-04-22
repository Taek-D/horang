"use client";

import { useEffect, useState } from "react";

type Feed = {
  maskedName: string;
  minutesAgo: number;
  qty: number;
};

const ROTATING_FEEDS: Feed[] = [
  { maskedName: "라*****1", minutesAgo: 7, qty: 1 },
  { maskedName: "디**트***", minutesAgo: 12, qty: 2 },
  { maskedName: "김*슬**", minutesAgo: 23, qty: 1 },
  { maskedName: "박**환*", minutesAgo: 41, qty: 3 }
];

export default function OrderFeed({ initial }: { initial?: Feed }) {
  const feeds = initial ? [initial, ...ROTATING_FEEDS] : ROTATING_FEEDS;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((v) => (v + 1) % feeds.length);
    }, 3000);
    return () => clearInterval(t);
  }, [feeds.length]);

  const f = feeds[idx];

  return (
    <div
      suppressHydrationWarning
      className="flex items-center gap-2 px-3 py-2 bg-[#EAF7EE]"
    >
      <span className="w-6 h-6 rounded-full bg-white border border-line flex items-center justify-center text-[12px]">
        👤
      </span>
      <p className="flex-1 text-[12px] text-ink-soft leading-tight">
        <span className="font-semibold">{f.maskedName}</span>
        <span className="text-ink-muted">
          {" "}
          님이 {f.minutesAgo}분 전 {f.qty}개를 주문했어요
        </span>
      </p>
      <span aria-hidden className="text-brand-green text-[14px]">
        📈
      </span>
    </div>
  );
}
