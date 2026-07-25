"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?category=original", label: "Original Millet Milk" },
    { href: "/products?category=flavoured", label: "Flavoured Variants" },
    { href: "/products?type=subscription", label: "Subscribe & Save" },
  ],
  company: [
    { href: "/about", label: "Our Story" },
    { href: "/science", label: "Our Science" },
    { href: "/blog", label: "Blog & Nutrition" },
    { href: "/contact", label: "Contact Us" },
  ],
  support: [
    { href: "/faq", label: "FAQs" },
    { href: "/orders", label: "Track Order" },
    { href: "/contact?type=distributor", label: "Become a Distributor" },
    { href: "/returns", label: "Returns Policy" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/shipping", label: "Shipping Policy" },
    { href: "/refund", label: "Refund Policy" },
  ],
};

const socialLinks = [
  {
    href: "https://instagram.com/milladhya",
    icon: Instagram,
    label: "Instagram",
  },
  { href: "https://twitter.com/milladhya", icon: Twitter, label: "Twitter" },
  { href: "https://facebook.com/milladhya", icon: Facebook, label: "Facebook" },
  { href: "https://youtube.com/@milladhya", icon: Youtube, label: "YouTube" },
];

const certifications = [
  "🛡️ FSSAI Licensed",
  "🔬 NABL Accredited Lab",
  "🌱 100% Natural",
  "🌾 Millet-Based",
  "🚫 No Preservatives",
  "🥛 Lactose Free",
];

export function Footer() {
  return (
    <footer className="bg-green-500 text-cream-50 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 bg-grid pointer-events-none" />

      {/* Certifications Bar */}
      <div className="border-b border-green-400/40">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="text-sm font-medium text-cream-200 whitespace-nowrap"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-0 relative z-10">
              <div className="relative w-[245px] h-[90px]">
                <Image
                  src="/logo.png"
                  alt="Milladhya"
                  fill
                  quality={100}
                  className="object-contain object-left drop-shadow-md"
                />
              </div>
            </Link>
            <p className="text-cream-200 text-sm leading-relaxed mb-6 max-w-xs mt-3 relative z-0">
              We believe nutrition should be clean, honest, and rooted in
              nature. Our millet milk is crafted for the health-conscious
              generation — sustainably made, scientifically backed.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-green-400/30 flex items-center justify-center text-cream-200 hover:bg-gold-400 hover:text-white transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4 uppercase text-xs tracking-widest">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-200 text-sm hover:text-gold-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cream-50 mb-4 uppercase text-xs tracking-widest">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-200 text-sm hover:text-gold-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cream-50 mb-4 uppercase text-xs tracking-widest">
              Support
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-200 text-sm hover:text-gold-400 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-cream-50 mb-4 uppercase text-xs tracking-widest">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:milladhyashree@gmail.com"
                  className="flex items-center gap-2 text-cream-200 text-sm hover:text-gold-400 transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  milladhyashree@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+917357190784"
                  className="flex items-center gap-2 text-cream-200 text-sm hover:text-gold-400 transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  +91 73571 90784
                </a>
              </li>
              <li className="flex items-start gap-2 text-cream-200 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Jaipur, Rajasthan, India</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-cream-100 mb-2 uppercase tracking-wider">
                Stay Updated
              </p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 rounded-lg bg-green-400/30 border border-green-400/40 text-cream-50 placeholder-cream-300 text-sm focus:outline-none focus:border-gold-400 min-w-0"
                  id="footer-newsletter-email"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-gold-400 text-white rounded-lg text-sm font-semibold hover:bg-gold-500 transition-colors whitespace-nowrap"
                  id="footer-newsletter-submit"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-400/30">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream-300 text-sm">
              © {new Date().getFullYear()} Milladhya. All rights reserved. Made
              with ❤️ in India.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cream-300 text-xs hover:text-cream-100 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
