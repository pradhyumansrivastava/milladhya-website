import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { Star, TrendingUp, Sparkles } from "lucide-react";

export const metadata = {
  title: "Shop Premium Millet Milk | Milladhya",
  description:
    "Explore our collection of premium, millet-based dairy alternatives. Lactose-free, gut-friendly, and naturally creamy.",
};

const staticFallbackProducts = [
  {
    id: "millet-milk-original",
    name: "Original Millet Milk",
    shortDescription: "Unsweetened. Creamy. Pure millet goodness.",
    description: "",
    price: 90,
    comparePrice: 120,
    slug: "original-millet-milk",
    isSubscribable: true,
    tags: ["Best Seller", "No Added Sugar"],
    imageUrl: "/images/original-product.png"
  },
  {
    id: "millet-milk-chocolate",
    name: "Chocolate Millet Milk",
    shortDescription: "Rich dark cocoa meets ancient grain nutrition.",
    description: "",
    price: 110,
    comparePrice: 140,
    slug: "chocolate-millet-milk",
    isSubscribable: true,
    tags: ["Kid Friendly", "Rich Protein"],
    imageUrl: "/images/chocolate-product.png"
  },
  {
    id: "millet-milk-mango",
    name: "Mango Millet Milk",
    shortDescription: "Tropical Alphonso mangoes blended perfectly.",
    description: "",
    price: 120,
    comparePrice: 150,
    slug: "mango-millet-milk",
    isSubscribable: true,
    tags: ["New", "Tropical Vibe"],
    imageUrl: "/images/mango-product.png"
  },
];

export default async function ShopPage() {
  let products = [];
  let dbConnected = true;

  try {
    const rawProducts = await prisma.product.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
      take: 3, // only show 3 products
    });

    if (rawProducts.length > 0) {
      products = rawProducts;
    } else {
      products = staticFallbackProducts;
      dbConnected = false;
    }
  } catch (error) {
    // Graceful fallback if database connection string is missing or refused
    products = staticFallbackProducts;
    dbConnected = false;
  }

  return (
    <div className="bg-cream-50 min-h-screen pt-28 pb-24 relative overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container-custom px-4 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 reveal in-view">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-sm font-semibold text-green-500 mb-6 border border-cream-200">
            <Sparkles className="w-4 h-4 text-gold-400" />
            100% Plant-Based
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-brown-500 mb-6 leading-tight">
            The Future of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-400">
              Dairy
            </span>{" "}
            is Here
          </h1>
          <p className="text-xl text-brown-400 leading-relaxed max-w-2xl mx-auto">
            Rich, deliciously creamy, and crafted to perfection using ancient
            Indian supergrains. Gentle on the gut, gentle on the planet.
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white/60 backdrop-blur-md rounded-3xl border border-cream-200 shadow-xl max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-cream-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="w-10 h-10 text-brown-300" />
            </div>
            <h2 className="font-display text-3xl font-bold text-brown-500 mb-4">
              Restocking Soon
            </h2>
            <p className="text-brown-400 text-lg">
              Our premium millet milk is currently brewing. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product, idx) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group relative bg-white/70 backdrop-blur-xl rounded-[2rem] overflow-hidden border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(45,80,22,0.1)] transition-all duration-500 flex flex-col hover:-translate-y-2 reveal in-view"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {/* Image Area */}
                <div className="aspect-[4/3] bg-gradient-to-br from-cream-100 to-cream-50 flex items-center justify-center relative p-8 overflow-hidden">
                  {/* Decorative background glow */}
                  <div
                    className={`absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-40 ${product.slug.includes("chocolate") ? "bg-brown-500" : product.slug.includes("mango") ? "bg-yellow-500" : "bg-green-500"}`}
                  />

                  <div className="relative z-10 w-full h-full p-4 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700 ease-out drop-shadow-2xl flex items-center justify-center">
                    {(() => {
                      const dbImage = (product as any).imageUrl || ((product as any).images?.[0]);
                      const fallbackImage = product.slug.includes("chocolate") 
                        ? "/images/chocolate-product.png" 
                        : product.slug.includes("mango") 
                        ? "/images/mango-product.png" 
                        : "/images/original-product.png";
                      const finalImage = dbImage || fallbackImage;

                      return finalImage ? (
                        <div className="relative w-full h-full min-h-[160px]">
                          <Image 
                            src={finalImage} 
                            alt={product.name}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </div>
                      ) : (
                        <span className="text-[100px]">
                          {product.slug.includes("chocolate") ? "🍫" : product.slug.includes("mango") ? "🥭" : "🥛"}
                        </span>
                      );
                    })()}
                  </div>

                  {/* Tags */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
                    {(product.tags || []).map((tag: string) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-brown-500 rounded-full shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8 flex flex-col flex-grow relative bg-white">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className="text-2xl font-bold font-display text-brown-500 group-hover:text-green-500 transition-colors leading-tight pr-4">
                      {product.name}
                    </h2>
                    <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-lg border border-green-100 flex-shrink-0">
                      <span className="text-xs font-bold text-green-600">
                        /litre
                      </span>
                    </div>
                  </div>

                  <p className="text-brown-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                    {product.shortDescription || product.description}
                  </p>

                  <div className="mt-auto pt-6 border-t border-cream-100/50 flex flex-col gap-4">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs text-brown-300 mb-1 font-medium tracking-wide uppercase">
                          Starting at
                        </p>
                        <div className="flex items-end gap-2">
                          <span className="font-display font-bold text-3xl text-brown-600 tracking-tight">
                            {formatCurrency(product.price)}
                          </span>
                          {product.comparePrice && (
                            <span className="text-sm text-brown-300 line-through mb-1 font-medium">
                              {formatCurrency(product.comparePrice)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      {product.isSubscribable && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
                          🔄 Subscribe & Save 10%
                        </span>
                      )}

                      <div className="w-10 h-10 rounded-full bg-cream-50 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white text-brown-400 transition-colors duration-300">
                        <span className="text-lg leading-none">+</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
