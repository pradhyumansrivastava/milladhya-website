import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog & Nutrition | Milladhya",
  description:
    "Read the latest articles on nutrition, gut health, sustainability, and why millet milk is the future of dairy alternatives.",
};

const posts = [
  {
    slug: "millet-milk-vs-oat-milk",
    title: "Millet Milk vs Oat Milk: Which is Right for You?",
    excerpt:
      "A deep dive into the nutritional profiles, sustainability metrics, and cooking suitability of both plant-based alternatives.",
    category: "Nutrition",
    readTime: 6,
    date: new Date("2024-03-15"),
    emoji: "🥛",
  },
  {
    slug: "gut-health-and-plant-milks",
    title: "The Gut Health Revolution: Why Plant Milks Are Winning",
    excerpt:
      "Learn how prebiotic fiber in millet supports your microbiome, reduces bloating, and improves nutrient absorption.",
    category: "Health",
    readTime: 8,
    date: new Date("2024-03-08"),
    emoji: "🫀",
  },
  {
    slug: "millet-farming-sustainability",
    title: "How Millet Farming Is Saving India's Soil",
    excerpt:
      "Millets grow in poor soils, need almost no water, and sequester carbon. Here's why they're the future of Indian agriculture.",
    category: "Sustainability",
    readTime: 5,
    date: new Date("2024-02-28"),
    emoji: "🌱",
  },
  {
    slug: "lactose-intolerance-in-india",
    title: "The Silent Epidemic: Lactose Intolerance in India",
    excerpt:
      "Over 60% of Indians are lactose intolerant, yet dairy remains a staple. Exploring the symptoms and the best alternatives.",
    category: "Health",
    readTime: 7,
    date: new Date("2024-02-15"),
    emoji: "🚫",
  },
  {
    slug: "calcium-without-dairy",
    title: "How to Get Enough Calcium Without Dairy",
    excerpt:
      "Worried about bone health on a plant-based diet? Discover the best plant sources of calcium, including fortified millet milk.",
    category: "Nutrition",
    readTime: 6,
    date: new Date("2024-02-02"),
    emoji: "🦴",
  },
  {
    slug: "cooking-with-millet-milk",
    title: "5 Traditional Recipes Reimagined with Millet Milk",
    excerpt:
      "From Payasam to Paneer gravies — how to use heat-stable millet milk in your everyday Indian cooking without compromising taste.",
    category: "Recipes",
    readTime: 4,
    date: new Date("2024-01-20"),
    emoji: "🥘",
  },
];

const categoryColors: Record<string, string> = {
  Nutrition: "badge-gold",
  Health: "badge-green",
  Sustainability: "badge-cream",
  Recipes: "bg-brown-100 text-brown-500 border border-brown-200",
};

export default function BlogPage() {
  // Select the first post as the featured post
  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <div className="bg-green-500 text-cream-50 py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
        <div className="container-custom relative z-10">
          <span className="badge bg-gold-400/20 text-gold-300 border-gold-400/30 mb-4 inline-flex">
            📖 Journal
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-4 tracking-tight">
            Nutrition & Lifestyle
          </h1>
          <p className="text-cream-200 text-lg max-w-2xl">
            Insights on gut health, plant-based nutrition, and sustainable
            living from the Milladhya team.
          </p>
        </div>
      </div>

      <div className="container-custom px-4 py-12 lg:py-16">
        {/* Featured Post */}
        <div className="mb-16">
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group relative block bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-cream-200"
          >
            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-auto bg-gradient-to-br from-cream-200 to-green-100 flex items-center justify-center relative overflow-hidden">
                <span className="text-8xl group-hover:scale-110 transition-transform duration-500 drop-shadow-md">
                  {featuredPost.emoji}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-cream-300/30 to-transparent pointer-events-none" />
              </div>

              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={cn(
                      "badge",
                      categoryColors[featuredPost.category] || "badge-cream",
                    )}
                  >
                    {featuredPost.category}
                  </span>
                  <span className="text-xs text-brown-300 font-medium">
                    {formatDate(featuredPost.date)}
                  </span>
                </div>

                <h2 className="font-display text-2xl lg:text-3xl font-bold text-green-500 mb-4 group-hover:text-gold-500 transition-colors leading-tight">
                  {featuredPost.title}
                </h2>

                <p className="text-brown-400 leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-cream-100">
                  <div className="flex items-center gap-2 text-brown-400 text-sm font-medium">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime} min read
                  </div>
                  <span className="text-green-500 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Regular Posts Grid */}
        <h3 className="font-display text-2xl font-bold text-green-500 mb-8">
          Latest Articles
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card-hover group block overflow-hidden bg-white flex flex-col h-full"
            >
              {/* Cover */}
              <div className="h-48 bg-gradient-to-br from-cream-100 to-cream-200 flex items-center justify-center relative overflow-hidden">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                  {post.emoji}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-cream-200/50 to-transparent pointer-events-none" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={cn(
                      "badge",
                      categoryColors[post.category] || "badge-cream",
                    )}
                  >
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-brown-300 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime} min read
                  </div>
                </div>

                <h3 className="font-display text-lg font-semibold text-green-500 mb-2 leading-tight group-hover:text-gold-500 transition-colors">
                  {post.title}
                </h3>
                <p className="text-brown-400 text-sm leading-relaxed line-clamp-3 mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-cream-100">
                  <span className="text-xs font-medium text-brown-400">
                    {formatDate(post.date)}
                  </span>
                  <span className="text-green-500 text-sm font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
