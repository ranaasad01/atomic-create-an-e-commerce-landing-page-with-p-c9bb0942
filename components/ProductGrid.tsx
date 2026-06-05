"use client";

import { useState, useMemo } from "react";
import { products } from "@/lib/products";
import { Category } from "@/lib/types";
import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const counts = useMemo(() => {
    const result: Record<string, number> = { All: products.length };
    products.forEach((p) => {
      result[p.category] = (result[p.category] || 0) + 1;
    });
    return result;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
            Our Products
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Browse our hand-picked selection of top-rated products across every category. New arrivals added weekly.
          </p>
        </div>

        <div className="mb-8">
          <CategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
            counts={counts}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
