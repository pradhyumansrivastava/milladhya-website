import type { Metadata } from "next";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductFilters } from "@/components/shop/ProductFilters";

export const metadata: Metadata = {
  title: "Shop Milladhya Millet Milk — Buy Online",
  description:
    "Buy Milladhya premium millet milk online. Lactose-free, heat-stable, gut-friendly. Original, Chocolate, Vanilla variants. Free delivery on orders above ₹399.",
};

const products = [
  {
    id: "millet-milk-original",
    name: "Original Millet Milk",
    shortDescription: "Unsweetened. Creamy. Pure millet goodness.",
    price: 90,
    comparePrice: 120,
    rating: 8.6,
    reviews: 0,
    slug: "original-millet-milk",
    tags: ["Best Seller", "Lactose Free"],
    stock: 100,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "Best Seller",
    volume: "1 Litre",
    category: "original",
    image: "/images/original-product.png",
  },
  {
    id: "millet-milk-chocolate",
    name: "Chocolate Millet Milk",
    shortDescription: "Rich dark cocoa meets ancient grain nutrition.",
    price: 110,
    comparePrice: 140,
    rating: 8.6,
    reviews: 0,
    slug: "chocolate-millet-milk",
    tags: ["New", "Kid Friendly"],
    stock: 80,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "New",
    volume: "1 Litre",
    category: "flavoured",
    image: "/images/chocolate-product.png",
  },
  {
    id: "millet-milk-mango",
    name: "Mango Millet Milk",
    shortDescription: "Naturally sweet with real Alphonso mango warmth.",
    price: 120,
    comparePrice: 150,
    rating: 8.6,
    reviews: 0,
    slug: "mango-millet-milk",
    tags: ["Gut Friendly", "High Protein"],
    stock: 90,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "Popular",
    volume: "1 Litre",
    category: "flavoured",
    image: "/images/mango-product.png",
  },
  {
    id: "millet-milk-bundle-6",
    name: "Taster's 6-Pack Bundle",
    shortDescription: "Try all our flavours. 2 Original, 2 Chocolate, 2 Mango.",
    price: 590,
    comparePrice: 650,
    rating: 8.8,
    reviews: 0,
    slug: "tasters-6-pack",
    tags: ["Bundle", "Try Them All"],
    stock: 50,
    isSubscribable: true,
    subscriptionDiscount: 15,
    badge: "Best Value",
    volume: "6x 1 Litre",
    category: "bundles",
    image: "/images/bundle-6-pack.png",
  },
  {
    id: "millet-milk-bundle-12",
    name: "Family 12-Pack Bundle",
    shortDescription: "Stock up and save big. 4 Original, 4 Chocolate, 4 Mango.",
    price: 1100,
    comparePrice: 1300,
    rating: 8.9,
    reviews: 0,
    slug: "family-12-pack",
    tags: ["Bundle", "Family Size"],
    stock: 40,
    isSubscribable: true,
    subscriptionDiscount: 15,
    badge: "Bulk Save",
    volume: "12x 1 Litre",
    category: "bundles",
    image: "/images/bundle-12-pack.png",
  },
];

export default function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; sort?: string };
}) {
  const { category, sort } = searchParams;

  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Page Header */}
      <div className="bg-green-500 text-cream-50 py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
        <div className="container-custom relative z-10">
          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-4 inline-flex">
            🌾 All Products
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-3">
            Shop Milladhya
          </h1>
          <p className="text-cream-200 text-lg max-w-xl">
            Premium millet milk in different variants and bundles. Free delivery
            above ₹399.
          </p>
        </div>
      </div>

      <div className="container-custom px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <ProductFilters activeCategory={category} />

        {/* Count */}
        <p className="text-brown-400 text-sm mb-6">
          Showing <strong className="text-brown-500">{filtered.length}</strong>{" "}
          products
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
