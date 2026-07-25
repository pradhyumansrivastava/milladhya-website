"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const categories = [
  { value: "", label: "All Products" },
  { value: "original", label: "Original" },
  { value: "flavoured", label: "Flavoured" },
  { value: "bundles", label: "Bundles" },
  { value: "subscription", label: "Subscription" },
];

export function ProductFilters({
  activeCategory,
}: {
  activeCategory?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-8">
      {categories.map((cat) => (
        <Link
          key={cat.value}
          href={cat.value ? `/products?category=${cat.value}` : "/products"}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200",
            (activeCategory ?? "") === cat.value
              ? "bg-green-500 text-cream-50 shadow-sm"
              : "bg-cream-200 text-brown-400 hover:bg-cream-300",
          )}
          id={`filter-${cat.value || "all"}`}
        >
          {cat.label}
        </Link>
      ))}
    </div>
  );
}
