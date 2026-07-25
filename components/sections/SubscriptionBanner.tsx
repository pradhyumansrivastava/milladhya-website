"use client";

import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { ArrowRight, RefreshCw, Package, Truck, Percent } from "lucide-react";

const perks = [
  { icon: Percent, label: "10% off every order" },
  { icon: RefreshCw, label: "Skip or pause anytime" },
  { icon: Truck, label: "Free delivery always" },
  { icon: Package, label: "Never run out" },
];

export function SubscriptionBanner() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="section bg-green-500 relative overflow-hidden"
      id="subscription"
    >
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-60 h-60 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-green-400/20 blur-3xl" />
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div
          className={cn(
            "max-w-4xl mx-auto text-center reveal",
            inView && "in-view",
          )}
        >
          {/* Icon */}
          <div className="w-16 h-16 bg-gold-400/20 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-gold-400/30">
            <RefreshCw className="w-8 h-8 text-gold-300" />
          </div>

          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-6 inline-flex">
            Monthly Subscription
          </span>

          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-4 leading-tight">
            Subscribe & Never Run Out of{" "}
            <span className="text-gold-300">Good Nutrition</span>
          </h2>
          <p className="text-cream-200 text-lg mb-10 max-w-xl mx-auto">
            Set up a monthly delivery of your favourite Milladhya products. Save
            10%, pause whenever you need, and enjoy free doorstep delivery.
          </p>

          {/* Perks */}
          <div
            className={cn(
              "grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 stagger-children",
              inView && "in-view",
            )}
          >
            {perks.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm"
              >
                <Icon className="w-6 h-6 text-gold-300" />
                <span className="text-cream-100 text-sm font-medium text-center">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products?type=subscription"
              className="btn-gold btn-lg w-full sm:w-auto group"
              id="subscribe-cta"
            >
              Start Your Subscription
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/about#subscription"
              className="text-cream-200 hover:text-cream-50 font-medium transition-colors text-sm underline underline-offset-4"
            >
              Learn how it works
            </Link>
          </div>

          <p className="text-cream-300 text-xs mt-6">
            No commitment. Cancel or pause anytime. Delivery every 30 days.
          </p>
        </div>
      </div>
    </section>
  );
}
