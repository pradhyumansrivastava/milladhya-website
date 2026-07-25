"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShoppingBag, RefreshCw, Zap } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { useCartStore } from "@/lib/store/cart";
import { formatCurrency, cn } from "@/lib/utils";
import toast from "react-hot-toast";

const products = [
  {
    id: "millet-milk-original",
    name: "Original Millet Milk",
    shortDescription:
      "Unsweetened. Creamy. Heat-stable. The everyday essential.",
    price: 90,
    comparePrice: 120,
    rating: 8.6,
    reviews: 0,
    image: "/images/original-product.png",
    slug: "original-millet-milk",
    tags: ["Best Seller", "Lactose Free"],
    stock: 100,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "Best Seller",
    badgeColor: "bg-green-500",
    emoji: "🥛",
    volume: "1 Litre",
  },
  {
    id: "millet-milk-chocolate",
    name: "Chocolate Millet Milk",
    shortDescription: "Rich dark cocoa meets ancient grain nutrition.",
    price: 110,
    comparePrice: 140,
    rating: 8.6,
    reviews: 0,
    image: "/images/chocolate-product.png",
    slug: "chocolate-millet-milk",
    tags: ["New", "Kid Friendly"],
    stock: 80,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "New",
    badgeColor: "bg-gold-400",
    emoji: "🍫",
    volume: "1 Litre",
  },
  {
    id: "millet-milk-vanilla",
    name: "Mango Millet Milk",
    shortDescription: "Naturally sweet with real vanilla bean warmth.",
    price: 120,
    comparePrice: 150,
    rating: 8.6,
    reviews: 0,
    image: "/images/mango-product.png",
    slug: "mango-millet-milk",
    tags: ["Gut Friendly", "High Protein"],
    stock: 90,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "Popular",
    badgeColor: "bg-brown-400",
    emoji: "🌼",
    volume: "1 Litre",
  },
];

export function ProductsHighlight() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (product: (typeof products)[0]) => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        comparePrice: product.comparePrice,
        image: product.image,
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
    <section
      className="section"
      style={{
        background: "linear-gradient(180deg, #faf6f0 0%, #f5f0e8 100%)",
      }}
      id="products"
      ref={ref}
    >
      <div className="container-custom px-4">
        {/* Header */}
        <div className={cn("text-center mb-14 reveal", inView && "in-view")}>
          <span className="badge-green mb-4 inline-flex text-sm">
            🌾 Our Products
          </span>
          <h2 className="section-title mb-4">
            Crafted for the Health-Conscious
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto text-brown-400">
            Every bottle is made from sustainably sourced millets,
            cold-processed to retain maximum nutrition, and never adulterated.
          </p>
        </div>

        {/* Product Grid */}
        <div
          className={cn(
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
            inView && "stagger-children in-view",
          )}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-[1.5rem] overflow-hidden border border-cream-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cream-100 to-cream-50" />
                <div className="absolute inset-0 p-4 drop-shadow-xl transform transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-3 group-hover:rotate-3 group-hover:drop-shadow-2xl">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    onLoad={(e) => {
                      (e.target as HTMLImageElement).style.opacity = "1";
                    }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* Badge */}
                <div
                  className={cn(
                    "absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-bold shadow-md",
                    product.badgeColor,
                  )}
                >
                  {product.badge}
                </div>

                {/* Subscribe indicator */}
                {product.isSubscribable && (
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 text-xs text-green-500 font-semibold shadow-sm">
                    <RefreshCw className="w-3 h-3" />
                    Sub
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {product.tags.map((tag) => (
                    <span key={tag} className="badge-cream text-[10px]">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display text-lg font-semibold text-green-500 mb-1 leading-tight group-hover:text-gold-500 transition-colors">
                  {product.name}
                </h3>
                <p className="text-brown-400 text-sm mb-4 line-clamp-2 flex-grow">
                  {product.shortDescription}
                </p>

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
                            : "text-cream-300",
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-brown-400">
                    {product.rating}
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-bold text-xl text-green-600">
                      {formatCurrency(product.price)}
                    </span>
                    {product.comparePrice && (
                      <span className="text-sm text-brown-300 line-through">
                        {formatCurrency(product.comparePrice)}
                      </span>
                    )}
                  </div>
                  {product.subscriptionDiscount && (
                    <span className="badge-gold text-[10px]">
                      Save {product.subscriptionDiscount}%
                    </span>
                  )}
                </div>

                {/* CTA */}
                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 btn-primary btn-sm text-sm py-2.5"
                    id={`add-to-cart-${product.id}`}
                  >
                    <ShoppingBag className="w-4 h-4 mr-1.5" />
                    Pre-Order
                  </button>
                  <Link
                    href={`/products/${product.slug}`}
                    className="w-10 h-10 flex items-center justify-center bg-cream-100 hover:bg-cream-200 rounded-xl transition-colors"
                    id={`view-product-${product.id}`}
                    aria-label="View product"
                  >
                    <ArrowRight className="w-4 h-4 text-brown-400" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-14">
          <Link
            href="/shop"
            className="btn-secondary btn-lg"
            id="view-all-products"
          >
            View All Products
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
