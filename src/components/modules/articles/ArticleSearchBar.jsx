"use client";
import { useState } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";

export default function ArticleSearchBar({ placeholder, onSearch, className = "mb-10" }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value.toLowerCase());
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`max-w-3xl mx-auto ${className}`}
    >
      <div className="flex items-center bg-white shadow-lg rounded-full border border-[var(--borderLight)] px-5 py-2 focus-within:ring-2 focus-within:ring-[var(--brandColor)] focus-within:border-transparent transition">
        <Search size={20} className="text-[var(--brandColor)] shrink-0" />
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder={placeholder || "Search..."}
          className="flex-1 min-w-0 bg-transparent outline-none px-3 py-2 text-[var(--textDark)] placeholder:text-gray-400"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="p-1.5 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition shrink-0"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </motion.div>
  );
}