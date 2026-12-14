"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  FileText,
} from "lucide-react";
import { useParams } from "next/navigation";
import ArticleSearchBar from "@/components/modules/articles/ArticleSearchBar";
import AlphabetFilter from "@/components/shared/AlphabetFilter";
import { useCategory } from "@/hooks/useCategory";
import { useNewsBySubCategory } from "@/hooks/useNews";
import { demoSubcategoriesByCategory } from "@/lib/doctorsDemo";
import { demoArticlesBySub } from "@/lib/articlesDemo";

const EMPTY_LIST = [];

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d)) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

export default function CategoryArticlesPage() {
  const params = useParams();

  const { subcategories: apiSubcategories = [], catLoading } = useCategory();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [activeLetter, setActiveLetter] = useState("All");

  const category = params?.category || "cardiology";

  // Demo fallback: only when the API finished loading and returned nothing
  const subcategories =
    apiSubcategories.length > 0 || catLoading
      ? apiSubcategories
      : demoSubcategoriesByCategory[category] || EMPTY_LIST;

  // Filter subcategories by category slug
  const filteredSubs = useMemo(() => {
    return subcategories.filter((sub) => sub?.category?.slug === category);
  }, [subcategories, category]);

  // Set default selected subcategory AFTER data loads
  useEffect(() => {
    if (filteredSubs.length && !selectedSubcategory) {
      setSelectedSubcategory(filteredSubs[0].name);
    }
  }, [filteredSubs, selectedSubcategory]);

  // Get active subcategory
  const activeSubcategory = useMemo(() => {
    return (
      filteredSubs.find((sub) => sub.name === selectedSubcategory) ||
      filteredSubs[0]
    );
  }, [filteredSubs, selectedSubcategory]);

  const { data: apiNews, isLoading } = useNewsBySubCategory(
    activeSubcategory?._id,
  );

  // Demo fallback: only when the API returned no articles
  const news =
    apiNews?.length > 0
      ? apiNews
      : demoArticlesBySub[activeSubcategory?._id] || EMPTY_LIST;

  const categoryTitle =
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

  // Letter filter + search
  const filteredNews = useMemo(() => {
    const term = searchTerm.trim();
    return news.filter((n) => {
      const matchesLetter =
        activeLetter?.toLowerCase() === "all" ||
        n?.title?.charAt(0)?.toLowerCase() === activeLetter.toLowerCase();
      const matchesSearch =
        !term ||
        n?.title?.toLowerCase().includes(term) ||
        n?.description?.toLowerCase().includes(term);
      return matchesLetter && matchesSearch;
    });
  }, [news, activeLetter, searchTerm]);

  if (filteredSubs?.length === 0) {
    return (
      <section className="py-20 pt-48 bg-[var(--bgLight)] min-h-screen">
        <div className="container mx-auto px-6 md:px-12">
          {catLoading ? (
            <p className="text-center text-[var(--textLight)]">
              Loading articles...
            </p>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-6 bg-gray-50 rounded-2xl border border-dashed border-gray-300 text-center">
              {/* Icon */}
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white shadow">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 7h18M5 7v10a2 2 0 002 2h10a2 2 0 002-2V7M9 11h6"
                  />
                </svg>
              </div>

              {/* Title */}
              <h2 className="mt-4 text-lg font-semibold text-gray-800">
                No Subcategories Found
              </h2>

              {/* Description */}
              <p className="mt-2 text-sm text-gray-500 max-w-sm">
                This category doesn’t have any subcategories yet.
              </p>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[var(--bgLight)] min-h-screen">
      {/* Hero */}
      <div className="pt-48 pb-10 bg-gradient-to-b from-[var(--brandColorLight)] to-[var(--bgLight)]">
        <div className="container mx-auto px-6 md:px-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[var(--textLight)] mb-8">
            <Link href="/articles" className="hover:text-[var(--brandColor)]">
              Articles
            </Link>
            <ChevronRight size={16} />
            <span className="text-[var(--brandColor)] font-medium">
              {categoryTitle}
            </span>
          </nav>

          {/* Header */}
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-3xl md:text-5xl font-bold text-[var(--textDark)]"
            >
              {categoryTitle} Articles
            </motion.h1>
            <div className="w-16 h-[3px] mx-auto mt-4 bg-[var(--brandAccent)] rounded-full" />
            <p className="text-[var(--textLight)] mt-4 max-w-3xl mx-auto">
              Browse medical guides, expert insights, and wellness advice by
              category and topic.
            </p>

            {/* Search */}
            <div className="mt-8">
              <ArticleSearchBar
                placeholder="Search articles in this category..."
                onSearch={setSearchTerm}
                className="mb-0"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 pb-20">
        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-10">
          {/* === LEFT: Subcategory Sidebar (desktop) === */}
          <aside className="hidden lg:block sticky top-36 h-fit bg-white border border-[var(--borderLight)] rounded-2xl z-10 shadow-sm p-4">
            <h3 className="text-lg font-semibold text-[var(--textDark)] mb-4">
              Subcategories
            </h3>
            <ul className="space-y-2">
              {filteredSubs.map((sub, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setSelectedSubcategory(sub.name)}
                    className={`w-full flex items-center justify-between text-left p-3 rounded-lg transition-all duration-200 ${
                      activeSubcategory?.name === sub.name
                        ? "bg-[var(--brandColor)] text-white font-medium"
                        : "hover:bg-[var(--brandColorLight)] text-[var(--textDark)]"
                    }`}
                  >
                    <span>{sub.name}</span>
                    {activeSubcategory?.name === sub.name && (
                      <ChevronRight size={16} />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* === RIGHT: Articles === */}
          <div className="min-w-0">
            {/* Subcategory chips (mobile / tablet) */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 mb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {filteredSubs.map((sub, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setSelectedSubcategory(sub.name)}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition ${
                    activeSubcategory?.name === sub.name
                      ? "bg-[var(--brandColor)] text-white border-[var(--brandColor)]"
                      : "bg-white text-[var(--textDark)] border-gray-200 hover:border-[var(--brandColor)]"
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
              <motion.h2
                key={activeSubcategory?.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-2xl font-semibold text-[var(--brandColor)]"
              >
                {activeSubcategory?.name}
              </motion.h2>
              {!isLoading && (
                <span className="text-sm text-[var(--textLight)]">
                  {filteredNews.length}{" "}
                  {filteredNews.length === 1 ? "article" : "articles"}
                </span>
              )}
            </div>

            <AlphabetFilter onSelect={setActiveLetter} active={activeLetter} />

            {isLoading ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl overflow-hidden border border-[var(--borderLight)] shadow-sm animate-pulse"
                  >
                    <div className="h-48 bg-gray-200" />
                    <div className="p-6 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-3 bg-gray-200 rounded w-full" />
                      <div className="h-3 bg-gray-200 rounded w-5/6" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredNews.length === 0 ? (
              <div className="flex flex-col items-center text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-50">
                  <FileText size={28} className="text-gray-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--textDark)]">
                  No articles found
                </h3>
                <p className="mt-2 text-sm text-[var(--textLight)] max-w-sm">
                  Try another topic, change the letter filter, or clear your
                  search.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredNews.map((article, i) => (
                  <motion.article
                    key={article.slug || i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: (i % 3) * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[var(--borderLight)] shadow-sm hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url(${article.image})` }}
                      />
                      <span className="absolute top-4 left-4 bg-white/95 text-[var(--brandColor)] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                        {activeSubcategory?.name}
                      </span>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs text-[var(--textLight)] mb-3">
                        {formatDate(article.createdAt) && (
                          <span className="inline-flex items-center gap-1">
                            <CalendarDays size={14} />{" "}
                            {formatDate(article.createdAt)}
                          </span>
                        )}
                        {article.readTime && (
                          <span className="inline-flex items-center gap-1">
                            <Clock size={14} /> {article.readTime} min read
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-semibold text-[var(--textDark)] mb-2 line-clamp-2 group-hover:text-[var(--brandColor)] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-[var(--textLight)] text-sm line-clamp-3 flex-1">
                        {article.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-7 h-7 rounded-full bg-[var(--brandColorLight)] text-[var(--brandColor)] text-xs font-semibold flex items-center justify-center shrink-0">
                            {article?.user?.name?.charAt(0) || "W"}
                          </span>
                          <span className="text-xs text-[var(--textLight)] truncate">
                            {article?.user?.name}
                          </span>
                        </div>
                        <Link
                          href={`/news?slug=${article.slug}`}
                          className="shrink-0 inline-flex items-center gap-1 text-sm text-[var(--brandColor)] font-medium group-hover:gap-2 transition-all"
                        >
                          Read More <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
