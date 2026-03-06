"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { news } from "@/data/news";
import PageHero from "@/components/PageHero";
import { Search } from "lucide-react";

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { label: "All", value: "all" },
    { label: "Agency News", value: "agency-news" },
    { label: "Transfers", value: "transfers" },
    { label: "Interviews", value: "interviews" },
    { label: "Press Releases", value: "press-releases" },
  ];

  const filteredNews = useMemo(() => {
    let result = news;
    if (activeCategory !== "all") result = result.filter((n) => n.category === activeCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((n) => n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q));
    }
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <>
      <PageHero
        title="News & Media"
        subtitle="Stay updated with the latest news, transfers, interviews, and press releases from Citron Sports Management Group."
        backgroundImage="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=1920&h=600&fit=crop"
      />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search news..."
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat.value
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Featured Article */}
          {filteredNews.length > 0 && (
            <article className="bg-white rounded-xl shadow-lg overflow-hidden mb-12 group">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <Image
                    src={filteredNews[0].image}
                    alt={filteredNews[0].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="bg-primary text-white text-xs font-medium px-3 py-1 rounded-full self-start capitalize mb-4">
                    {filteredNews[0].category.replace("-", " ")}
                  </span>
                  <time className="text-sm text-gray-400">
                    {new Date(filteredNews[0].date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </time>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2 group-hover:text-primary transition-colors">
                    {filteredNews[0].title}
                  </h2>
                  <p className="text-gray-600 mt-4">{filteredNews[0].content}</p>
                </div>
              </div>
            </article>
          )}

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.slice(1).map((item) => (
              <article key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-primary text-white text-xs font-medium px-2.5 py-1 rounded-full capitalize">
                      {item.category.replace("-", " ")}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <time className="text-xs text-gray-400">
                    {new Date(item.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </time>
                  <h3 className="text-lg font-bold text-gray-900 mt-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No news articles found.</p>
              <button
                onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
                className="mt-4 text-primary font-semibold hover:text-accent transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Media Gallery Placeholder */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">Media Gallery</h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-10" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=300&fit=crop",
                "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400&h=300&fit=crop",
              ].map((src, i) => (
                <div key={i} className="relative h-40 rounded-lg overflow-hidden group cursor-pointer">
                  <Image
                    src={src}
                    alt={`Gallery image ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
