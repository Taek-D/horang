"use client";

import Link from "next/link";
import QuantityStepper from "./QuantityStepper";
import type { ActiveGroupbuy } from "@/lib/mockData";

const AVATAR_BG = ["#FFD9CF", "#D9E8FF", "#E0F2E6", "#FFE9B3", "#F2E3FF"];

export default function ActiveGroupbuyCard({
  item
}: {
  item: ActiveGroupbuy;
}) {
  return (
    <article className="rounded-card border border-line bg-white overflow-hidden">
      {/* 실시간 주문 알림 바 */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#EAF7EE] border-b border-line">
        <div className="flex -space-x-2">
          {AVATAR_BG.slice(0, 4).map((bg, i) => (
            <span
              key={i}
              className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-ink-soft"
              style={{ background: bg }}
              aria-hidden
            >
              {String.fromCharCode(65 + i)}
            </span>
          ))}
          <span
            className="w-6 h-6 rounded-full border-2 border-white bg-surface-section flex items-center justify-center text-[10px] text-ink-muted"
            aria-hidden
          >
            +α
          </span>
        </div>
        <p className="flex-1 text-[12px] text-ink-soft leading-tight">
          <span className="font-semibold">{item.recentOrder.maskedName}</span>
          <span className="text-ink-muted">
            {" "}
            님이 {item.recentOrder.minutesAgo}분 전{" "}
            {item.recentOrder.qty}개를 주문했어요
          </span>
        </p>
        <span aria-hidden className="text-brand-green text-[14px]">
          📈
        </span>
      </div>

      {/* 상품 정보 영역 */}
      <Link href={`/groupbuys/${item.id}`} className="block px-3 pt-3">
        <h3 className="text-[15px] font-semibold text-ink leading-snug">
          {item.title}
        </h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="inline-flex items-center gap-1 rounded-chip px-2.5 py-1 text-[12px] font-medium text-danger-red bg-[rgba(255,103,103,0.08)] border border-danger-red">
            {item.endsInHours}시간 뒤 마감
          </span>
          <span className="inline-flex items-center gap-1 rounded-chip px-2.5 py-1 text-[12px] text-ink-soft bg-surface-card border border-line">
            📦 {item.pickupStart} ~ {item.pickupEnd}
          </span>
        </div>
      </Link>

      {/* 경고 문구 */}
      <p className="px-3 pt-3 text-[12px] text-danger-red font-medium">
        {item.warning}
      </p>

      {/* 옵션 행 */}
      <ul className="px-3 pb-3 pt-2 divide-y divide-line">
        {item.options.map((o, i) => (
          <li key={i} className="flex items-center justify-between py-3 gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-ink truncate">{o.label}</p>
              <p className="text-[14px] text-ink-soft mt-0.5">
                {o.price.toLocaleString("ko-KR")}원
              </p>
            </div>
            <QuantityStepper />
          </li>
        ))}
      </ul>
    </article>
  );
}
