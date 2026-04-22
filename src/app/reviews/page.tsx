import Link from "next/link";
import ReviewCard from "@/components/ReviewCard";
import { reviews } from "@/lib/mockData";

export default function ReviewsPage() {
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
          <h1 className="text-[15px] font-semibold text-ink">
            호랑마켓 고객 후기
          </h1>
          <span className="w-10" aria-hidden />
        </div>
      </header>

      <section className="px-4 py-4 flex flex-col gap-3">
        {reviews.map((r) => (
          <div key={r.id} className="[&>article]:w-full">
            <ReviewCard item={r} />
          </div>
        ))}
      </section>
    </main>
  );
}
