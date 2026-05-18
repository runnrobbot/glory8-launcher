import { motion } from "framer-motion";
import { ExternalLink, WrenchIcon } from "lucide-react";
import { resolveIcon } from "../../lib/icons";

const CATEGORY_COLORS = {
  Operations: { bg: "rgba(217,119,6,0.07)", text: "#b45309", border: "rgba(217,119,6,0.18)" },
  Finance: { bg: "rgba(34,197,94,0.06)", text: "#16a34a", border: "rgba(34,197,94,0.12)" },
  HR: { bg: "rgba(239,68,68,0.06)", text: "#dc2626", border: "rgba(239,68,68,0.12)" },
  IT: { bg: "rgba(168,85,247,0.06)", text: "#9333ea", border: "rgba(168,85,247,0.12)" },
  Default: { bg: "rgba(100,116,139,0.06)", text: "#64748b", border: "rgba(100,116,139,0.12)" },
};

export default function SystemCard({ system, index }) {
  const Icon = resolveIcon(system.icon);
  const isOnline = system.status === "online" && !system.maintenance;
  const categoryStyle = CATEGORY_COLORS[system.category] || CATEGORY_COLORS.Default;
  const localIcon = system.iconUrl || null; // dari Firestore, bukan localStorage

  const handleClick = () => {
    if (!system.maintenance) {
      window.open(system.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
      whileHover={!system.maintenance ? { y: -2 } : {}}
      onClick={handleClick}
      className={`group relative rounded-2xl p-5 transition-all duration-300 select-none ${
        system.maintenance ? "cursor-not-allowed opacity-60" : "cursor-pointer"
      }`}
      style={{
        background: "rgba(255,255,255,0.9)",
        border: "1px solid rgba(0,0,0,0.07)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)",
      }}
      onMouseEnter={(e) => {
        if (!system.maintenance) {
          e.currentTarget.style.boxShadow =
            "0 2px 8px rgba(0,0,0,0.06), 0 12px 32px rgba(0,0,0,0.06), 0 0 0 1px rgba(217,119,6,0.15)";
          e.currentTarget.style.borderColor = "rgba(217,119,6,0.18)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow =
          "0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)";
        e.currentTarget.style.borderColor = "rgba(0,0,0,0.07)";
      }}
    >
      {/* Top row: icon + status */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center overflow-hidden"
          style={{
            background: system.maintenance
              ? "rgba(107,114,128,0.07)"
              : categoryStyle.bg,
            border: `1px solid ${system.maintenance ? "rgba(0,0,0,0.06)" : categoryStyle.border}`,
          }}
        >
          {system.maintenance ? (
            <WrenchIcon size={18} className="text-slate-400" />
          ) : localIcon ? (
            <img
              src={localIcon}
              alt={system.title}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <Icon size={18} style={{ color: categoryStyle.text }} />
          )}
        </div>

        <div className="flex flex-col items-end gap-1.5">
          {/* Status dot */}
          <div className="flex items-center gap-1.5">
            <span
              className={`text-xs font-sans font-medium ${
                system.maintenance
                  ? "text-amber-500"
                  : isOnline
                  ? "text-emerald-600"
                  : "text-red-500"
              }`}
            >
              {system.maintenance ? "Maintenance" : isOnline ? "Online" : "Offline"}
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                system.maintenance
                  ? "bg-amber-400"
                  : isOnline
                  ? "bg-emerald-400 animate-pulse"
                  : "bg-red-400"
              }`}
            />
          </div>

          {/* Category badge */}
          {system.category && (
            <span
              className="text-xs font-sans font-normal px-2 py-0.5 rounded-full"
              style={{
                background: categoryStyle.bg,
                color: categoryStyle.text,
                border: `1px solid ${categoryStyle.border}`,
              }}
            >
              {system.category}
            </span>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display font-semibold text-slate-800 text-sm leading-snug mb-1.5 group-hover:text-slate-900 transition-colors">
        {system.title}
      </h3>

      {/* Description */}
      <p className="text-xs font-sans text-slate-400 leading-relaxed line-clamp-2 mb-4">
        {system.maintenance
          ? "This system is currently undergoing scheduled maintenance. Please check back later."
          : system.description}
      </p>

      {/* Footer: URL + arrow */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-300 truncate max-w-[160px]">
          {system.url
            ? system.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
            : "—"}
        </span>
        {!system.maintenance && (
          <ExternalLink
            size={13}
            className="text-slate-300 group-hover:text-amber-400 transition-colors flex-shrink-0"
          />
        )}
      </div>

      {/* Maintenance overlay */}
      {system.maintenance && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.01) 10px, rgba(0,0,0,0.01) 11px)",
          }}
        />
      )}
    </motion.div>
  );
}
