"use client";

import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { Milk, Leaf, Heart, Zap, Droplets, Shield } from "lucide-react";

const benefits = [
  {
    icon: Milk,
    title: "Lactose Free",
    description:
      "Completely free from lactose and dairy proteins, making it ideal for the 60%+ Indians who are lactose intolerant.",
    color: "bg-green-50",
    iconColor: "text-green-500",
    iconBg: "bg-green-100",
  },
  {
    icon: Heart,
    title: "Gut Friendly",
    description:
      "Rich in prebiotic fiber from millets that feeds your gut microbiome, promoting better digestion and immunity.",
    color: "bg-gold-50",
    iconColor: "text-gold-500",
    iconBg: "bg-gold-100",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    description:
      "Millets use 70% less water than rice and no synthetic fertilizers — our milk is a gift to the planet.",
    color: "bg-green-50",
    iconColor: "text-green-500",
    iconBg: "bg-green-100",
  },
  {
    icon: Zap,
    title: "Protein Rich",
    description:
      "Packed with essential amino acids and up to 12g of plant protein per serving — perfect for active lifestyles.",
    color: "bg-gold-50",
    iconColor: "text-gold-500",
    iconBg: "bg-gold-100",
  },
  {
    icon: Droplets,
    title: "Heat Stable",
    description:
      "Unlike most plant milks, Milladhya doesn't break or curdle when heated — chai, coffee, and cooking friendly.",
    color: "bg-green-50",
    iconColor: "text-green-500",
    iconBg: "bg-green-100",
  },
  {
    icon: Shield,
    title: "No Additives",
    description:
      "Zero carrageenan, zero artificial flavours, zero hidden sugars. Every ingredient has a purpose.",
    color: "bg-gold-50",
    iconColor: "text-gold-500",
    iconBg: "bg-gold-100",
  },
];

export function BenefitsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      className="section bg-cream-100 relative overflow-hidden"
      id="benefits"
      ref={ref}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-green-500/5 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gold-400/8 blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className={cn("text-center mb-14 reveal", inView && "in-view")}>
          <span className="badge-gold mb-4 inline-flex">✨ Why Milladhya</span>
          <h2 className="section-title mb-4">
            Nutrition That Works{" "}
            <span className="text-gradient-gold">For You</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            We've reimagined dairy for a healthier, more sustainable future —
            without compromising on taste or nutrition.
          </p>
        </div>

        {/* Benefits Grid */}
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children",
            inView && "in-view",
          )}
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className={cn(
                  "group relative rounded-3xl p-7 border border-cream-200 transition-all duration-300",
                  "hover:shadow-card-hover hover:-translate-y-1 cursor-default",
                  benefit.color,
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110",
                    benefit.iconBg,
                  )}
                >
                  <Icon className={cn("w-7 h-7", benefit.iconColor)} />
                </div>

                <h3 className="font-display text-xl font-semibold text-green-500 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-brown-400 leading-relaxed text-sm">
                  {benefit.description}
                </p>

                {/* Hover accent */}
                <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
