import Link from "next/link";
import { categories } from "@/lib/mockData";

export default function CategoryNav() {
  return (
    <nav className="bg-white px-2 py-4">
      <ul className="grid grid-cols-5 gap-1">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/groupbuys/category/${c.id}`}
              className="flex flex-col items-center gap-2"
            >
              <span className="w-12 h-12 rounded-full bg-surface-section flex items-center justify-center text-2xl">
                {c.emoji}
              </span>
              <span className="text-[12px] text-ink-soft">{c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
