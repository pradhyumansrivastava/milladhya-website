"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Star, RefreshCw, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatCurrency, cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    shortDescription: string;
    price: number;
    comparePrice?: number;
    rating: number;
    reviews: number;
    slug: string;
    tags: string[];
    stock: number;
    isSubscribable: boolean;
    subscriptionDiscount?: number;
    badge?: string;
    volume: string;
    category?: string;
    image?: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const badgeColorMapping: Record<string, string> = {
    "Best Seller": "bg-green-500",
    New: "bg-gold-400",
    Popular: "bg-brown-400",
    Trending: "bg-green-400",
    "Best Value": "bg-gold-500",
    Subscribe: "bg-green-600",
  };

  const badgeColor = product.badge
    ? badgeColorMapping[product.badge] || "bg-green-500"
    : "";

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        comparePrice: product.comparePrice,
        image: product.image || "/images/placeholder.jpg",
        slug: product.slug,
        stock: product.stock,
        isSubscribable: product.isSubscribable,
        subscriptionDiscount: product.subscriptionDiscount,
      },
      1,
      false,
    );
    toast.success(`${product.name} pre-ordered! 🎉`);
  };

  return (
    <div className="product-card group bg-white flex flex-col h-full">
      {/* Image Container */}
      <Link
        href={`/products/${product.slug}`}
        className="relative h-[220px] bg-cream-100 overflow-hidden block"
      >
        {/* Image/Placeholder gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-cream-200 via-cream-100 to-green-50 flex flex-col items-center justify-center p-6 text-center overflow-visible">
          {product.image ? (
            <div className="relative w-full h-[150px] transform transition-transform duration-700 ease-out drop-shadow-xl group-hover:scale-110 group-hover:-translate-y-3 group-hover:rotate-3 group-hover:drop-shadow-2xl">
              <Image 
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>
          ) : (
            <div className="text-6xl mb-3 drop-shadow-md">
              {product.category === "bundles" ||
              product.category === "subscription"
                ? "📦"
                : "🥛"}
            </div>
          )}
          {!product.image && (
            <p className="text-xs text-brown-400 font-semibold tracking-wide uppercase mt-2">
              {product.volume}
            </p>
          )}
        </div>

        {/* Badges */}
        {product.badge && (
          <div
            className={cn(
              "absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-bold shadow-sm",
              badgeColor,
            )}
          >
            {product.badge}
          </div>
        )}

        {/* Subscription Indicator */}
        {product.isSubscribable && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1.5 text-[10px] text-green-600 font-bold uppercase tracking-wider shadow-sm border border-green-100">
            <RefreshCw className="w-3 h-3" />
            Sub
          </div>
        )}
      </Link>

      {/* Content Container */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3 min-h-[24px]">
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="badge-cream text-[10px] uppercase font-bold tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title & Description */}
        <Link
          href={`/products/${product.slug}`}
          className="block mb-4 flex-grow"
        >
          <h3 className="font-display text-lg font-semibold text-green-500 mb-1.5 leading-tight group-hover:text-gold-500 transition-colors">
            {product.name}
          </h3>
          <p className="text-brown-400 text-sm line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-4">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={cn(
                  "w-3.5 h-3.5",
                  s <= Math.round(product.rating)
                    ? "fill-gold-400 text-gold-400"
                    : "text-cream-200 fill-cream-200",
                )}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-brown-400">
            {product.rating}
          </span>
        </div>

        {/* Price & Action */}
        <div className="pt-4 border-t border-cream-100 mt-auto">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="price text-xl">
                  {formatCurrency(product.price)}
                </span>
                {product.comparePrice && (
                  <span className="price-compare text-sm text-brown-300">
                    {formatCurrency(product.comparePrice)}
                  </span>
                )}
              </div>
              {product.subscriptionDiscount && (
                <p className="text-[10px] text-green-600 font-medium mt-0.5">
                  Save{" "}
                  {formatCurrency(
                    product.price * (product.subscriptionDiscount / 100),
                  )}{" "}
                  with subscription
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 btn-primary btn-sm py-2.5 shadow-sm hover:shadow-md h-[42px]"
              aria-label={`Pre-order ${product.name}`}
            >
              <ShoppingBag className="w-4 h-4 mr-1.5" />
              Pre-Order
            </button>
            <Link
              href={`/products/${product.slug}`}
              className="w-[42px] h-[42px] shrink-0 flex items-center justify-center bg-cream-100 hover:bg-cream-200 hover:text-green-600 rounded-xl transition-colors border border-transparent hover:border-cream-300"
              aria-label="View product details"
            >
              <ArrowRight className="w-4 h-4 text-brown-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
