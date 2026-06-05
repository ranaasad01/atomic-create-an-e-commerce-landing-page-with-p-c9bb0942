"use client";

import Link from "next/link";
import { ShoppingCart, ArrowLeft, Package } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";
import OrderSummary from "@/components/OrderSummary";

export default function CartPage() {
  const { items, totalItems } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Shopping Cart</h1>
            <p className="text-gray-500 mt-1 text-sm">
              {totalItems === 0
                ? "Your cart is empty"
                : totalItems === 1
                ? "1 item in your cart"
                : totalItems + " items in your cart"}
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6">
              <ShoppingCart className="w-12 h-12 text-orange-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 max-w-sm mb-8">
              Looks like you have not added anything to your cart yet. Explore our products and find something you love!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-orange-200 hover:-translate-y-0.5"
            >
              <Package className="w-4 h-4" />
              Browse Products
            </Link>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-sm text-center">
              <div>
                <p className="text-2xl font-bold text-gray-900">500+</p>
                <p className="text-xs text-gray-400 mt-1">Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">Free</p>
                <p className="text-xs text-gray-400 mt-1">Shipping $50+</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">30d</p>
                <p className="text-xs text-gray-400 mt-1">Free Returns</p>
              </div>
            </div>
          </div>
        ) : (
          /* Cart with items */
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-base font-bold text-gray-900">
                    Cart Items ({totalItems})
                  </h2>
                </div>
                <div className="divide-y divide-gray-50">
                  {items.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Promo code */}
              <div className="mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Have a promo code?</h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code (e.g. SAVE20)"
                    className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  />
                  <button className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <OrderSummary />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
