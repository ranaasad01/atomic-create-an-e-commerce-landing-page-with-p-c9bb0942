"use client";

import { Category } from "@/lib/types";
import { categories } from "@/lib/products";

interface CategoryFilterProps {
  active: Category;
  onChange: (cat: Category) => void;
  counts: Record<string, number>;
}

export default function CategoryFilter({ active, onChange, counts }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat as Category)}
          className={
            active === cat
              ? "inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 bg-orange-500 text-white shadow-md shadow-orange-200"
              : "inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-500"
          }
        >
          {cat}
          <span
            className={
              active === cat
                ? "text-xs bg-white/25 rounded-full px-1.5 py-0.5 leading-none"
                : "text-xs bg-gray-100 rounded-full px-1.5 py-0.5 leading-none"
            }
          >
            {counts[cat] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
}
