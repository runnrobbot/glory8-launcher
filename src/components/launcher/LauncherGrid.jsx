import { useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import SystemCard from "./SystemCard";
import SearchBar from "../ui/SearchBar";

const CATEGORIES = ["All", "Operations", "Finance", "HR", "IT"];

export default function LauncherGrid({ systems, loading }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSystems =
    activeCategory === "All"
      ? systems
      : systems.filter((s) => s.category === activeCategory);

  const handleSearchSelect = (system) => {
    if (!system.maintenance) {
      window.open(system.url, "_blank", "noopener,noreferrer");
    }
  };

  const availableCategories = CATEGORIES.filter(
    (cat) => cat === "All" || systems.some((s) => s.category === cat)
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8"
      >
        <SearchBar systems={systems} onSelect={handleSearchSelect} />
      </motion.div>

      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex items-center gap-2 mb-6 overflow-x-auto pb-1 hide-scrollbar"
      >
        <span className="text-xs font-sans text-slate-400 mr-1 flex-shrink-0">Filter:</span>
        {availableCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-all duration-200 ${
              activeCategory === cat
                ? ""
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-100/80"
            }`}
            style={
              activeCategory === cat
                ? {
                    background: "rgba(217,119,6,0.07)",
                    border: "1px solid rgba(217,119,6,0.18)",
                    color: "#b45309",
                  }
                : { border: "1px solid transparent" }
            }
          >
            {cat}
          </button>
        ))}
        <div className="ml-auto flex-shrink-0 text-xs font-sans text-slate-400">
          {filteredSystems.length} system{filteredSystems.length !== 1 ? "s" : ""}
        </div>
      </motion.div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl h-48 animate-pulse"
              style={{ background: "rgba(0,0,0,0.04)" }}
            />
          ))}
        </div>
      ) : filteredSystems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: "rgba(0,0,0,0.04)" }}
          >
            <Layers size={22} className="text-slate-400" />
          </div>
          <p className="text-sm font-sans text-slate-500 mb-1">No systems in this category</p>
          <p className="text-xs font-sans text-slate-400">
            Select a different filter or add new systems via Admin.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSystems.map((system, index) => (
            <SystemCard key={system.id} system={system} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
