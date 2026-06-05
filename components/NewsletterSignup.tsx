"use client";

import { useState } from "react";
import { Mail, Check } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="bg-gray-900 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-500/20 rounded-full mb-5">
          <Mail className="w-7 h-7 text-orange-400" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
          Get Exclusive Deals
        </h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto">
          Subscribe to our newsletter and be the first to know about flash sales, new arrivals, and members-only discounts. No spam, ever.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 bg-green-500/20 border border-green-500/30 text-green-400 px-6 py-4 rounded-2xl font-medium">
            <Check className="w-5 h-5" />
            You&apos;re subscribed! Check your inbox for a welcome gift.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
              {error && <p className="text-red-400 text-xs mt-2 text-left pl-4">{error}</p>}
            </div>
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 whitespace-nowrap shadow-lg shadow-orange-500/30 hover:-translate-y-0.5"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-gray-600 text-xs mt-5">
          By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
