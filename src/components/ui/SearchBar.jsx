import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { resolveIcon } from "../../lib/icons";
import { getIconFromLocal } from "../../lib/imageStorage";

export default function SearchBar({ systems, onSelect }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const filtered = query.trim()
    ? systems.filter(
        (s) =>
          s.title.toLowerCase().includes(query.toLowerCase()) ||
          s.description?.toLowerCase().includes(query.toLowerCase()) ||
          s.category?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setQuery("");
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="relative max-w-xl mx-auto">
      <div
        className="relative flex items-center rounded-xl transition-all duration-200"
        style={{
          background: "rgba(255,255,255,0.95)",
          border: focused
            ? "1px solid rgba(217,119,6,0.3)"
            : "1px solid rgba(0,0,0,0.08)",
          boxShadow: focused
            ? "0 0 0 3px rgba(217,119,6,0.06), 0 2px 8px rgba(0,0,0,0.06)"
            : "0 1px 4px rgba(0,0,0,0.04)",
        }}
      >
        <Search
          size={15}
          className="absolute left-4 text-slate-400 pointer-events-none"
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search systems… (⌘K)"
          className="w-full pl-10 pr-10 py-3 bg-transparent text-sm font-sans text-slate-700 placeholder-slate-400 outline-none rounded-xl"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
          >
            <X size={13} />
          </button>
        )}
        <div className="absolute right-3 flex items-center gap-1 pointer-events-none">
          {!query && (
            <kbd className="hidden sm:inline-flex px-1.5 py-0.5 text-xs font-mono text-slate-400 bg-slate-100 rounded border border-slate-200">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      <AnimatePresence>
        {focused && filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 rounded-xl overflow-hidden z-40"
            style={{
              background: "rgba(255,255,255,0.99)",
              border: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            }}
          >
            {filtered.map((system) => {
              const Icon = resolveIcon(system.icon);
              const localIcon = getIconFromLocal(system.id);
              return (
                <button
                  key={system.id}
                  onClick={() => {
                    onSelect(system);
                    setQuery("");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left border-b border-slate-50 last:border-0"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden"
                    style={{
                      background: "rgba(217,119,6,0.07)",
                      border: "1px solid rgba(217,119,6,0.12)",
                    }}
                  >
                    {localIcon ? (
                      <img src={localIcon} alt={system.title} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <Icon size={15} className="text-amber-500" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-sans font-medium text-slate-700 truncate">
                      {system.title}
                    </div>
                    <div className="text-xs font-sans text-slate-400 truncate mt-0.5">
                      {system.description}
                    </div>
                  </div>
                  {system.maintenance && (
                    <span className="ml-auto text-xs font-sans text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                      Maintenance
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}

        {focused && query && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-full mt-2 left-0 right-0 rounded-xl px-4 py-6 text-center z-40"
            style={{
              background: "rgba(255,255,255,0.99)",
              border: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            }}
          >
            <p className="text-sm font-sans text-slate-400">
              No systems found for "{query}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
