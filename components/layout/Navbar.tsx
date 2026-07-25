"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, User, ChevronDown, Search } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useSession } from "next-auth/react";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/science", label: "Our Science" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  const totalItems = useCartStore((s) => s.totalItems);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled || !isHome
            ? "bg-cream-100/95 backdrop-blur-md shadow-card border-b border-cream-200"
            : "bg-transparent",
        )}
      >
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <div className="relative w-[158px] h-[58px]">
                <Image
                  src="/logo.png"
                  alt="Milladhya Logo"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "nav-link px-4 py-2 rounded-lg text-sm",
                    pathname === link.href && "nav-link-active text-green-500",
                    pathname !== link.href && "hover:bg-cream-200/60",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search - Desktop */}
              <button
                className="hidden lg:flex p-2.5 rounded-xl text-brown-400 hover:bg-cream-200 transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl text-brown-400 hover:bg-cream-200 transition-colors"
                aria-label={`Cart (${totalItems} items)`}
                id="cart-button"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-400 text-white text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </button>

              {/* Auth */}
              {session ? (
                <Link
                  href={
                    (session.user as any)?.role === "ADMIN"
                      ? "/admin"
                      : "/account"
                  }
                  className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-cream-200 hover:bg-cream-300 transition-colors text-sm font-medium text-brown-500"
                  id="account-link"
                >
                  <User className="w-4 h-4" />
                  {session.user?.name?.split(" ")[0] || "Account"}
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="hidden lg:inline-flex btn-primary btn-sm text-sm"
                  id="login-button"
                >
                  Login
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden p-2.5 rounded-xl text-brown-400 hover:bg-cream-200 transition-colors"
                aria-label="Toggle menu"
                id="mobile-menu-toggle"
              >
                {isMobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div className="lg:hidden bg-cream-100/98 backdrop-blur-md border-t border-cream-200 shadow-lg animate-slide-down">
            <div className="container-custom px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-xl font-medium transition-all duration-200",
                    pathname === link.href
                      ? "bg-green-500 text-white"
                      : "text-brown-500 hover:bg-cream-200",
                  )}
                  id={`mobile-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-cream-200">
                {session ? (
                  <Link
                    href="/account"
                    className="flex items-center gap-2 px-4 py-3 rounded-xl text-brown-500 hover:bg-cream-200"
                  >
                    <User className="w-4 h-4" />
                    My Account
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    className="block btn-primary text-center w-full mt-2"
                    id="mobile-login-button"
                  >
                    Login / Sign Up
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
