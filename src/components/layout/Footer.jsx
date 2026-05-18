import { motion } from "framer-motion";
import { Globe, Server } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="border-t"
      style={{
        borderColor: "rgba(0,0,0,0.06)",
        background:
          "linear-gradient(180deg, transparent 0%, rgba(248,250,252,0.5) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img
                src="/logo-sampingan.png"
                alt="Glory8"
                className="h-6 w-auto object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <div
                className="w-6 h-6 rounded-md items-center justify-center text-xs font-display font-bold text-white hidden"
                style={{ background: "linear-gradient(135deg, #334155 0%, #475569 100%)" }}
              >
                G
              </div>
              <span className="font-display text-sm font-semibold text-slate-700">Glory8 Main</span>
            </div>
            <p className="text-xs font-sans text-slate-400 leading-relaxed">
              Centralized internal workspace launcher for Glory8 Company operational systems.
            </p>
          </div>

          {/* Network */}
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <Server size={12} className="text-slate-400" />
              <span className="text-xs font-sans font-semibold text-slate-600 uppercase tracking-wider">
                Network
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Globe size={11} className="text-slate-400" />
                <span className="text-xs font-mono text-slate-500">72.61.209.205</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-sans text-slate-500">Internal Network — Active</span>
              </div>
            </div>
          </div>

          {/* Build */}
          <div className="md:text-right">
            <div className="text-xs font-sans font-semibold text-slate-600 uppercase tracking-wider mb-3">
              Build Info
            </div>
            <div className="space-y-1">
              <div className="text-xs font-mono text-slate-400">v1.0.0-production</div>
            </div>
          </div>
        </div>

        <div
          className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}
        >
          <p className="text-xs font-sans text-slate-400">
            © {new Date().getFullYear()} Glory8. All rights reserved. Internal use only.
          </p>
          <p className="text-xs font-sans text-slate-400">
            Confidential — Not for external distribution
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
