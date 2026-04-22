"use client";

import { useEffect, useState } from "react";
import { banners } from "@/lib/mockData";

export default function PromoBanner() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((v) => (v + 1) % banners.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="px-4 pt-3">
      <div className="relative overflow-hidden rounded-card">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${idx * 100}%)` }}
        >
          {banners.map((b) => (
            <div
              key={b.id}
              className="w-full shrink-0 aspect-[16/9] flex flex-col justify-between p-4 text-ink"
              style={{
                background: `linear-gradient(135deg, ${b.bgFrom} 0%, ${b.bgTo} 100%)`
              }}
            >
              <div>
                <span className="inline-block px-2 py-0.5 bg-white/80 rounded text-[11px] font-bold tracking-tight">
                  {b.discount}
                </span>
                <h3 className="mt-2 text-[20px] font-extrabold leading-tight">
                  {b.title}
                </h3>
                <p className="text-[13px] opacity-80">{b.subtitle}</p>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="line-through text-[12px] opacity-60">
                  {b.priceFrom.toLocaleString("ko-KR")}
                </span>
                <span className="text-[22px] font-extrabold">
                  {b.priceTo.toLocaleString("ko-KR")}원
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute right-3 bottom-3 px-2 py-0.5 rounded-chip bg-black/40 text-white text-[11px]">
          {idx + 1}/{banners.length}
        </div>
      </div>
    </div>
  );
}
