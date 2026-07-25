"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Leaf, Shield, Zap } from "lucide-react";

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 10;
      const mascot = el.querySelector(".mascot-float") as HTMLElement;
      if (mascot) {
        mascot.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
      }
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #f5f0e8 0%, #eef5e8 50%, #faf6f0 100%)",
      }}
      id="hero"
    >
      {/* Animated Background Blobs */}
      <div
        className="absolute top-[-15%] right-[-10%] w-[700px] h-[700px] rounded-full opacity-20 pointer-events-none animate-pulse"
        style={{ background: "radial-gradient(circle, #4A8A1C, transparent)" }}
      />
      <div
        className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #C8960C, transparent)",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(circle, #2D5016, transparent)" }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="container-custom px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center pt-20 pb-20 lg:pt-28 lg:pb-28">
          {/* Left: Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-in"
              style={{
                background: "rgba(45,80,22,0.08)",
                border: "1px solid rgba(45,80,22,0.2)",
              }}
            >
              <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
              <span className="text-green-500 text-sm font-semibold tracking-wide">
                India's First Heat-Stable Millet Milk 🌾
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6 animate-slide-up"
              style={{ color: "#1A2F0C" }}
            >
              Clean Nutrition.{" "}
              <span className="relative inline-block">
                <span
                  style={{
                    background: "linear-gradient(135deg, #C8960C, #E8B84B)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Powered
                </span>
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 300 8"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,6 Q75,0 150,6 Q225,12 300,6"
                    stroke="#C8960C"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              by Millets.
            </h1>

            {/* Subhead */}
            <p
              className="text-xl md:text-2xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 animate-slide-up text-brown-400"
              style={{ animationDelay: "100ms" }}
            >
              A premium millet milk that is{" "}
              <strong className="text-green-500 font-semibold">
                lactose-free
              </strong>
              , gut-friendly, and never splits in your chai. Made for
              health-conscious India.
            </p>

            {/* Trust indicators row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10">
              {[
                { icon: Leaf, text: "100% Natural" },
                { icon: Shield, text: "Lab Certified" },
                { icon: Zap, text: "Heat Stable" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/70 backdrop-blur-sm rounded-full border border-cream-200 shadow-sm"
                >
                  <Icon className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-xs font-semibold text-brown-500">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Removed Social Proof for pre-launch phase */}

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slide-up"
              style={{ animationDelay: "200ms" }}
            >
              <Link
                href="/shop"
                className="btn-primary btn-lg group w-full sm:w-auto"
                id="hero-shop-cta"
              >
                Join Waitlist
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/science"
                className="btn-secondary btn-lg w-full sm:w-auto"
                id="hero-science-cta"
              >
                Our Science
              </Link>
            </div>
          </div>

          {/* Right: Product Visual */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            {/* Glow ring */}
            <div
              className="absolute w-80 h-80 md:w-[480px] md:h-[480px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(200,150,12,0.15) 0%, rgba(45,80,22,0.05) 60%, transparent 100%)",
              }}
            />

            {/* Main product image */}
            <div className="mascot-float relative w-72 h-72 md:w-[420px] md:h-[420px] transition-transform duration-500 ease-out">
              <Image
                src="/images/original-product.png"
                alt="Milladhya Original Millet Milk"
                fill
                className="object-contain drop-shadow-2xl"
                priority
                sizes="(max-width: 768px) 288px, 420px"
              />
            </div>

            {/* Floating badge top right */}
            <div
              className="absolute top-4 right-0 md:-right-4 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border border-cream-200 animate-float"
              style={{ animationDelay: "0s" }}
            >
              <p className="text-xs font-bold text-green-500 mb-0.5">
                🌱 Plant-Based
              </p>
              <p className="text-xs text-brown-400">No dairy. Ever.</p>
            </div>

            {/* Floating badge bottom left */}
            <div
              className="absolute bottom-16 left-0 md:-left-4 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border border-cream-200 animate-float"
              style={{ animationDelay: "1.5s" }}
            >
              <p className="text-xs font-bold text-green-500 mb-0.5">
                🔬 Heat-Stable
              </p>
              <p className="text-xs text-brown-400">Perfect in chai & coffee</p>
            </div>

            {/* Info badge */}
            <div
              className="absolute bottom-4 right-4 bg-green-500 text-white rounded-2xl px-4 py-3 shadow-xl animate-float"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-sm font-bold">🚀 Launching Soon</span>
              </div>
              <p className="text-[10px] text-green-100">Join the waitlist!</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-5 h-8 rounded-full border-2 border-brown-300 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-brown-300 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
