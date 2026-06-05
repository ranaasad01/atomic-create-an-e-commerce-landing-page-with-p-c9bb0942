"use client";

import { useCart } from "@/context/CartContext";
import { ArrowRight, Shield, Truck } from 'lucide-react';

export default function OrderSummary() {
  const { subtotal, clearCart } = useCart();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
      <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {shipping === 0 ? (
            <span className="text-green-600 font-medium">Free</span>
          ) : (
            <span className="font-medium text-gray-900">${shipping.toFixed(2)}</span>
          )}
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Estimated Tax (8%)</span>
          <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
        </div>

        {subtotal < 50 && subtotal > 0 && (
          <div className="bg-orange-50 border border-orange-100 rounded-xl px-3 py-2.5 text-xs text-orange-700">
            Add <strong>${(50 - subtotal).toFixed(2)}</strong> more to get free shipping!
          </div>
        )}

        <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base text-gray-900">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={() => alert("Checkout coming soon! This is a demo store.")}
        className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-orange-200 hover:-translate-y-0.5"
      >
        Proceed to Checkout
        <ArrowRight className="w-4 h-4" />
      </button>

      <button
        onClick={clearCart}
        className="mt-3 w-full text-sm text-gray-400 hover:text-red-500 transition-colors py-2"
      >
        Clear Cart
      </button>

      <div className="mt-5 space-y-2.5 border-t border-gray-100 pt-5">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Shield className="w-4 h-4 text-green-500 shrink-0" />
          Secure checkout with SSL encryption
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Truck className="w-4 h-4 text-blue-500 shrink-0" />
          Free returns within 30 days
        </div>
      </div>
    </div>
  );
}
