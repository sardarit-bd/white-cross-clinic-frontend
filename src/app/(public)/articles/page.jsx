"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CalendarCheck, SearchX } from "lucide-react";
import ArticleSearchBar from "@/components/modules/articles/ArticleSearchBar";
import { useCategory } from "@/hooks/useCategory";
import { demoArticleCategories } from "@/lib/articlesDemo";

export default function ArticlesPage() {
  const [query, setQuery] = useState("");
  const { categories: cats = [], catLoading } = useCategory();

  const apiCategories = cats.map((category) => {
    return {
      slug: category.slug,
      name: category.name,
      description: category.description,
      image: category.thumbnail,
    };
  });

  // Demo fallback: only when the API finished loading and returned nothing
  const categories =
    apiCategories.length > 0 || catLoading
      ? apiCategories
      : demoArticleCategories;

  const filtered = query.trim()
    ? categories.filter(
        (cat) =>
          cat?.name?.toLowerCase().includes(query) ||
          cat?.description?.toLowerCase()?.includes(query),
      )
    : categories;

  const isLoading = catLoading && categories.length === 0;

  return (
    <section className="bg-[var(--bgLight)] min-h-screen">
      {/* Hero */}
      <div className="pt-48 pb-14 bg-gradient-to-b from-[var(--brandColorLight)] to-[var(--bgLight)]">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 bg-white text-[var(--brandColor)] text-sm font-medium px-4 py-1.5 rounded-full shadow-sm mb-5"
          >
            <BookOpen size={16} /> Health Library
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl md:text-5xl font-bold text-[var(--textDark)]"
          >
            Medical Knowledge Hub
          </motion.h1>
          <div className="w-16 h-[3px] mx-auto mt-4 bg-[var(--brandAccent)] rounded-full" />
          <p className="text-[var(--textLight)] mt-4 max-w-3xl mx-auto">
            Browse through our medical resources organized by specialty.
          </p>

          <div className="mt-8">
            <ArticleSearchBar
              placeholder="Search categories..."
              onSearch={setQuery}
              className="mb-0"
            />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="container mx-auto px-6 md:px-12 pb-20">
        {!isLoading && (
          <p className="text-sm text-[var(--textLight)] mb-6">
            Showing {filtered.length}{" "}
            {filtered.length === 1 ? "category" : "categories"}
          </p>
        )}

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden border border-[var(--borderLight)] shadow-sm animate-pulse"
              >
                <div className="h-52 bg-gray-200" />
                <div className="p-6 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-4/5" />
                  <div className="h-4 bg-gray-200 rounded w-1/3 mt-5" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.length > 0 ? (
              filtered.map((cat, i) => (
                <motion.div
                  key={cat.slug || cat.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.08, duration: 0.4 }}
                  whileHover={{ y: -6 }}
                >
                  <Link
                    href={`/articles/${cat.name.toLowerCase()}`}
                    className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-[var(--borderLight)] shadow-md hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-52 overflow-hidden bg-gray-100">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url(${cat.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      <h3 className="absolute bottom-4 left-5 right-5 text-xl font-semibold text-white">
                        {cat?.name}
                      </h3>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-[var(--textLight)] text-sm leading-relaxed line-clamp-3 flex-1">
                        {cat?.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1 text-[var(--brandColor)] font-medium group-hover:gap-2 transition-all">
                        Explore {cat?.name} <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center text-center py-16">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white shadow">
                  <SearchX size={28} className="text-gray-400" />
                </div>
                <p className="text-[var(--textLight)] mt-4">
                  No categories found.
                </p>
              </div>
            )}
          </div>
        )}

        {/* CTA banner */}
        <div
          className="mt-16 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
          style={{
            background:
              "linear-gradient(135deg, var(--brandColor), var(--brandColorDark))",
          }}
        >
          <div>
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              Need personal medical advice?
            </h3>
            <p className="text-white/80 mt-1 text-sm md:text-base">
              Our specialists are ready to help. Book an appointment in a few
              clicks.
            </p>
          </div>
          <Link
            href="/appointment"
            className="shrink-0 inline-flex items-center gap-2 bg-white text-[var(--brandColor)] font-semibold px-7 py-3 rounded-full shadow-md hover:shadow-lg transition"
          >
            <CalendarCheck size={18} /> Book Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
