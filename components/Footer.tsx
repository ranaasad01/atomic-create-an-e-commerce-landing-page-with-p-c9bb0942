"use client";

import Link from "next/link";
import { Sparkles, MessageCircle as Twitter, Code2 as Github, Globe as Facebook, Briefcase as Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <Sparkles className="w-5 h-5 text-orange-500" />
              Lumi<span className="text-orange-500">Shop</span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Your one-stop destination for quality products at unbeatable prices. Shop smarter, live better.
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-orange-500 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Github className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Shop</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/#products" className="hover:text-orange-500 transition-colors">All Products</Link></li>
              <li><Link href="/#deals" className="hover:text-orange-500 transition-colors">Today&apos;s Deals</Link></li>
              <li><Link href="/#products" className="hover:text-orange-500 transition-colors">Electronics</Link></li>
              <li><Link href="/#products" className="hover:text-orange-500 transition-colors">Clothing</Link></li>
              <li><Link href="/#products" className="hover:text-orange-500 transition-colors">Home &amp; Living</Link></li>
              <li><Link href="/#products" className="hover:text-orange-500 transition-colors">Sports</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Support</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Returns &amp; Refunds</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <a href="mailto:hello@lumishop.com" className="hover:text-orange-500 transition-colors">hello@lumishop.com</a>
              </li>
              <li className="text-sm">Mon–Fri, 9am–6pm EST</li>
              <li className="text-sm">1-800-LUMI-SHOP</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>&copy; {new Date().getFullYear()} LumiShop. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
