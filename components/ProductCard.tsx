"use client";

import { useState } from "react";
import { ShoppingCart, Star, Eye, Check } from 'lucide-react';
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

const badgeStyles: Record<string, string> = {
  sale: "bg-red-500 text-white",
  new: "bg-green-500 text-white",
  hot: "bg-orange-500 text-white",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={
            star <= Math.round(rating)
              ? "w-3.5 h-3.5 fill-amber-400 text-amber-400"
              : "w-3.5 h-3.5 fill-gray-200 text-gray-200"
          }
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const badgeLabel =
    product.badge === "sale" && discount ? "-" + discount + "%" : product.badge;

  const btnClass = added
    ? "flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full transition-all duration-200 bg-green-500 text-white"
    : "flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full transition-all duration-200 bg-orange-500 hover:bg-orange-600 text-white shadow-sm";

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {product.badge && (
          <span
            className={
              "absolute top-3 left-3 text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full " +
              badgeStyles[product.badge]
            }
          >
            {badgeLabel}
          </span>
        )}

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
          <button className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-white text-gray-800 text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5 shadow-lg hover:bg-gray-50">
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <p className="text-xs text-orange-500 font-semibold uppercase tracking-wide">
          {product.category}
        </p>

        <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-orange-500 transition-colors">
          {product.name}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center gap-2 mt-auto pt-1">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500">
            {product.rating} ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button onClick={handleAddToCart} className={btnClass}>
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added!
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
