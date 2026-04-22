"use client";

import { useEffect, useState } from "react";
import { notices } from "@/lib/mockData";

export default function NoticeStrip() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx((v) => (v + 1) % notices.length);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="px-3 py-2 bg-white">
      <div
        className="flex items-center gap-2 rounded-chip px-3 py-2 text-[13px] font-medium overflow-hidden"
        style={{
          background: "#FFF7D6",
          color: "#8A6D00"
        }}
      >
        <span aria-hidden>🔔</span>
        <div className="relative h-5 flex-1 overflow-hidden">
          <div
            className="flex flex-col transition-transform duration-500 ease-in-out"
            style={{ transform: `translateY(-${idx * 20}px)` }}
          >
            {notices.map((n, i) => (
              <span
                key={i}
                className="h-5 leading-5 whitespace-nowrap text-ellipsis overflow-hidden"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
        <span className="text-[11px] opacity-70">
          {idx + 1}/{notices.length}
        </span>
        <span aria-hidden>›</span>
      </div>
    </div>
  );
}
