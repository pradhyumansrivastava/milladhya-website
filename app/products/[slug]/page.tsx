import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  ShoppingCart,
  Heart,
  Shield,
  Droplets,
  Leaf,
  ChevronRight,
  Star,
  Plus,
  Minus,
  ArrowRight,
} from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { AddToCartButton } from "./components/AddToCartButton";

// Fallback static list for demo/failsafe
const staticFallbackProducts = [
  {
    id: "millet-milk-original",
    name: "Original Millet Milk",
    shortDescription: "Unsweetened. Creamy. Pure millet goodness.",
    description:
      "Our Original Millet Milk is the perfect starting point for your plant-based journey. Made with just three ingredients — water, premium millets, and a pinch of rock salt. It's carefully cold-pressed and enzyme-treated to ensure it never splits when heated, making it the ultimate dairy substitute for your daily chai, coffee, or cooking. Experience zero-compromise creaminess without the heavy sluggishness of dairy.",
    price: 90,
    comparePrice: 120,
    rating: 8.6,
    reviews: 0,
    slug: "original-millet-milk",
    tags: ["Best Seller", "Lactose Free", "Unsweetened"],
    stock: 100,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "Best Seller",
    volume: "1 Litre",
    category: "original",
    ingredients:
      "Filtered Water, Indian Pearl Millet (9%), Cold Pressed Sunflower Oil (1%), Rock Salt, Calcium Carbonate.",
    nutritionFacts: [
      { label: "Energy", value: "383 kcal" },
      { label: "Protein", value: "9.17 g" },
      { label: "Carbohydrates", value: "78.72 g" },
      { label: "Total Fat", value: "0.68 g" },
      { label: "Dietary Fiber", value: "0.9 g" },
      { label: "Ash", value: "0.3 g" },
    ],
    benefits: [
      {
        icon: Droplets,
        title: "Barista Grade",
        desc: "Perfectly heat-stable for Chai & Coffee.",
      },
      {
        icon: Leaf,
        title: "Prebiotic Fiber",
        desc: "Naturally rich in gut-healthy fibers.",
      },
      {
        icon: Shield,
        title: "Zero Sugar",
        desc: "No added sugars or artificial flavors.",
      },
    ],
  },
  {
    id: "millet-milk-chocolate",
    name: "Chocolate Millet Milk",
    shortDescription: "Rich dark cocoa meets ancient grain nutrition.",
    description:
      "Indulge in the rich, velvety taste of our Chocolate Millet Milk. We use premium single-origin Indian dark cocoa and sweeten it naturally with dates. It's the perfect guilt-free treat for kids and adults alike, offering a substantial protein punch without the heavy sugar load of traditional chocolate milks. Enjoy it chilled straight out of the bottle or gently warmed.",
    price: 110,
    comparePrice: 140,
    rating: 8.6,
    reviews: 0,
    slug: "chocolate-millet-milk",
    tags: ["New", "Kid Friendly", "Refined Sugar Free"],
    stock: 80,
    isSubscribable: true,
    subscriptionDiscount: 10,
    badge: "New",
    volume: "1 Litre",
    category: "flavoured",
    ingredients:
      "Filtered Water, Indian Pearl Millet (9%), Date Syrup, Single-Origin Cocoa Powder (2%), Cold Pressed Sunflower Oil (1%), Rock Salt, Calcium Carbonate.",
    nutritionFacts: [
      { label: "Energy", value: "395 kcal" },
      { label: "Protein", value: "9.5 g" },
      { label: "Carbohydrates", value: "81.0 g" },
      { label: "Total Fat", value: "0.9 g" },
      { label: "Dietary Fiber", value: "1.1 g" },
      { label: "Ash", value: "0.4 g" },
    ],
    benefits: [
      {
        icon: Shield,
        title: "Date Sweetened",
        desc: "Sweetened naturally with whole Dates.",
      },
      {
        icon: Droplets,
        title: "Rich Cocoa",
        desc: "High in Iron & Magnesium from pure Cocoa.",
      },
      {
        icon: Leaf,
        title: "Post-Workout",
        desc: "Great guilt-free recovery drink.",
      },
    ],
  },
  {
    id: "millet-milk-bundle-6",
    name: "Taster's 6-Pack Bundle",
    shortDescription: "Try all our flavours. 2 Original, 2 Chocolate, 2 Mango.",
    description: "Can't decide? Try them all. Our Taster's 6-Pack includes 2 bottles each of Original, Chocolate, and Mango millet milk. Discover your favourite flavour while enjoying the incredible nutritional benefits of India's finest millets.",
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
    ingredients: "Refer to individual product bottles for ingredients.",
    nutritionFacts: [
      { label: "Energy", value: "Varies" },
      { label: "Protein", value: "Varies" },
    ],
    benefits: [
      {
        icon: Leaf,
        title: "Variety",
        desc: "Taste our complete premium range.",
      },
    ],
  },
  {
    id: "millet-milk-bundle-12",
    name: "Family 12-Pack Bundle",
    shortDescription: "Stock up and save big. 4 Original, 4 Chocolate, 4 Mango.",
    description: "The ultimate family supply. Our 12-Pack bundle provides enough premium millet milk for the whole family, ensuring you never run out of your favourite healthy dairy alternative.",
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
    ingredients: "Refer to individual product bottles for ingredients.",
    nutritionFacts: [
      { label: "Energy", value: "Varies" },
      { label: "Protein", value: "Varies" },
    ],
    benefits: [
      {
        icon: Shield,
        title: "Best Value",
        desc: "Maximum savings for regular buyers.",
      },
    ],
  },
];

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  let product = staticFallbackProducts.find((p) => p.slug === params.slug);
  try {
    const dbProduct = await prisma.product.findUnique({
      where: { slug: params.slug },
    });
    if (dbProduct) product = dbProduct as any;
  } catch (e) {}

  if (!product) return { title: "Product Not Found | Milladhya" };

  return {
    title: `${product.name} | Milladhya`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  let product: any = null;

  try {
    const dbProduct = await prisma.product.findUnique({
      where: { slug: params.slug },
    });
    if (dbProduct) {
      // Merge DB product with fallback UI structure (like benefits/nutrition) if missing
      const fallbackData =
        staticFallbackProducts.find((p) => p.slug === params.slug) ||
        staticFallbackProducts[0];
      product = { ...fallbackData, ...dbProduct };
    }
  } catch (e) {
    product = staticFallbackProducts.find((p) => p.slug === params.slug);
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-cream-50 min-h-screen pt-28 pb-20">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-brown-400 mb-8 font-medium">
          <Link href="/" className="hover:text-green-500 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/shop" className="hover:text-green-500 transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-brown-500">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Main Visual Column */}
          <div className="space-y-6">
            <div className="aspect-[4/5] bg-white rounded-[3rem] p-12 flex items-center justify-center relative overflow-hidden border border-cream-200 shadow-xl group">
              <div
                className={`absolute inset-0 opacity-10 transition-opacity duration-700 group-hover:opacity-30 ${product.slug.includes("chocolate") ? "bg-brown-500" : "bg-green-500"}`}
              />
              <div className="relative z-10 text-[180px] drop-shadow-2xl animate-float">
                {product.slug.includes("chocolate") ? "🍫" : "🥛"}
              </div>
              {product.badge && (
                <div className="absolute top-8 left-8 z-20">
                  <span className="px-4 py-1.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>
            {/* Gallery Thumbnails (Static Placeholder for now) */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-2xl bg-white border ${i === 0 ? "border-green-500 ring-2 ring-green-500/20" : "border-cream-200"} flex items-center justify-center opacity-80 hover:opacity-100 cursor-pointer transition-all`}
                >
                  <span className="text-3xl">
                    {product.slug.includes("chocolate") ? "🍫" : "🥛"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Data Column */}
          <div className="flex flex-col py-6">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 bg-gold-50 px-3 py-1 rounded-full border border-gold-100">
                  <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                  <span className="text-sm font-bold text-gold-600">
                    {product.rating || "4.9"}
                  </span>
                </div>
                <button className="text-sm text-brown-400 hover:text-green-500 font-medium underline underline-offset-4 transition-colors">
                  Read {product.reviews || "100+"} Reviews
                </button>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold text-brown-500 mb-4 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-4 mb-6">
                <span className="font-display font-bold text-4xl text-green-600">
                  {formatCurrency(product.price)}
                </span>
                {product.comparePrice && (
                  <span className="text-xl text-brown-300 line-through font-medium">
                    {formatCurrency(product.comparePrice)}
                  </span>
                )}
                <span className="text-sm font-semibold text-green-500 bg-green-50 px-2 py-1 rounded">
                  Save{" "}
                  {Math.round((1 - product.price / product.comparePrice) * 100)}
                  %
                </span>
              </div>

              <p className="text-lg text-brown-400 leading-relaxed font-medium">
                {product.shortDescription}
              </p>
            </div>

            <div className="w-full h-px bg-cream-200 mb-8" />

            {/* Subscribe Box */}
            {product.isSubscribable && (
              <div className="bg-white rounded-2xl border-2 border-green-500 p-6 shadow-sm mb-8 relative">
                <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl">
                  MOST POPULAR
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-5 h-5 rounded-full border-[6px] border-green-500"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-brown-500 mb-1">
                      Subscribe & Save 10%
                    </h4>
                    <p className="text-sm text-brown-400 mb-3">
                      Get fresh delivery every week. Cancel anytime.
                    </p>
                    <span className="font-display font-bold text-2xl text-green-600">
                      {formatCurrency(product.price * 0.9)}{" "}
                      <span className="text-sm text-brown-400 font-sans font-medium">
                        / bottle
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Action Area */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center bg-white border border-cream-200 rounded-2xl shadow-sm overflow-hidden h-[60px] sm:w-[140px] flex-shrink-0">
                <button className="flex-1 h-full flex items-center justify-center text-brown-400 hover:bg-cream-50 hover:text-brown-600 transition-colors">
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-10 text-center font-bold text-lg text-brown-500">
                  1
                </span>
                <button className="flex-1 h-full flex items-center justify-center text-brown-400 hover:bg-cream-50 hover:text-brown-600 transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <AddToCartButton
                product={{
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: "/mock.png", // Mocked due to emoji usage
                }}
              />

              <button className="h-[60px] w-[60px] flex-shrink-0 bg-white border border-cream-200 text-brown-400 rounded-2xl flex items-center justify-center hover:bg-cream-50 hover:text-red-500 transition-colors shadow-sm">
                <Heart className="w-6 h-6" />
              </button>
            </div>

            {/* Benefits Icons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {(product.benefits || []).map((benefit: any, idx: number) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-start gap-2 p-4 bg-white rounded-2xl border border-cream-200 shadow-[0_2px_10px_rgb(0,0,0,0.02)]"
                  >
                    <div className="w-10 h-10 bg-cream-50 rounded-xl flex items-center justify-center border border-cream-100">
                      <Icon className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-brown-500 mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-xs text-brown-400 leading-tight">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Description Details */}
            <div className="prose prose-brown max-w-none mb-12">
              <h3 className="text-2xl font-display font-bold text-brown-500 mb-4">
                The Cleanest Milk
              </h3>
              <p className="text-brown-400 leading-relaxed mb-6">
                {product.description}
              </p>
              
              <h4 className="text-xl font-display font-bold text-brown-500 mb-3 mt-8">
                Nutritional Facts <span className="text-sm font-normal text-brown-400 ml-2">(Per 100g)</span>
              </h4>
              <div className="bg-white border border-cream-200 rounded-2xl overflow-hidden shadow-sm">
                {product.nutritionFacts?.map((fact: any, i: number) => (
                  <div key={fact.label} className={cn("flex justify-between items-center p-3 text-sm border-b border-cream-100 last:border-0", i % 2 === 0 ? 'bg-cream-50/50' : 'bg-white')}>
                    <span className="font-medium text-brown-400">{fact.label}</span>
                    <span className="font-bold text-green-600">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
