"use client";

import Link from "next/link";
import { ArrowRight, Star } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500 opacity-10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-400 opacity-10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 text-orange-400 text-sm font-medium">
              <Star className="w-3.5 h-3.5 fill-orange-400" />
              Trusted by 50,000+ happy shoppers
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Discover Products{" "}
              <span className="text-orange-500">You&apos;ll Love</span>
            </h1>

            <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
              Shop the latest trends in electronics, fashion, home essentials, and sports gear — all curated for quality and value. Free shipping on orders over $50.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#deals"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 backdrop-blur-sm"
              >
                View Deals
              </Link>
            </div>

            <div className="flex flex-wrap gap-8 pt-4 border-t border-white/10">
              <div>
                <p className="text-2xl font-bold text-white">500+</p>
                <p className="text-sm text-gray-400">Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">4.9 Stars</p>
                <p className="text-sm text-gray-400">Avg. Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Free</p>
                <p className="text-sm text-gray-400">Returns</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden h-48 bg-gray-700">
                <img
                  src="https://m.media-amazon.com/images/I/610ub5kytVL._AC_UF894,1000_QL80_.jpg"
                  alt="Headphones"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-36 bg-gray-700">
                <img
                  src="https://m.media-amazon.com/images/I/610ub5kytVL._AC_UF894,1000_QL80_.jpg"
                  alt="Yoga Mat"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="rounded-2xl overflow-hidden h-36 bg-gray-700">
                <img
                  src="https://i5.walmartimages.com/seo/SLLINGLUO-20-Pieces-Coffee-Set-Tea-Set-with-Metal-Stand-Vintage-Porcelain-Tea-Cup-Set-Rose-Ceramics-Coffee-Tea-Set-Gold_63fc9ed2-b223-4f99-823a-11c8566c063f.b1973dccaa19af9fb6611d3aa7358d3b.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"
                  alt="Coffee Set"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 bg-gray-700">
                <img
                  src="https://i5.walmartimages.com/seo/SLLINGLUO-20-Pieces-Coffee-Set-Tea-Set-with-Metal-Stand-Vintage-Porcelain-Tea-Cup-Set-Rose-Ceramics-Coffee-Tea-Set-Gold_63fc9ed2-b223-4f99-823a-11c8566c063f.b1973dccaa19af9fb6611d3aa7358d3b.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"
                  alt="Jacket"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
