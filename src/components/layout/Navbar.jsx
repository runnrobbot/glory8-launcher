import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, Shield } from "lucide-react";
import { useDateTime } from "../../hooks/useDateTime";

export default function Navbar({ user, onAdminClick, onLogout }) {
  const { timeStr, dateStr } = useDateTime();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-nav"
          : "bg-white/70 backdrop-blur-md"
      }`}
      style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/logo-sampingan.png"
              alt="Glory8"
              className="h-8 w-auto object-contain"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div
              className="w-8 h-8 rounded-lg items-center justify-center text-sm font-display font-bold text-white hidden"
              style={{
                background: "linear-gradient(135deg, #334155 0%, #475569 100%)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
              }}
            >
              G
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-base font-semibold text-slate-800 tracking-tight">
                Glory8
              </span>
              <span className="text-xs font-sans font-medium tracking-widest uppercase text-slate-400">
                Main
              </span>
            </div>
          </div>

          {/* Center — Date/Time (desktop) */}
          <div className="hidden md:flex flex-col items-center">
            <span className="font-mono text-sm font-medium text-slate-600 tabular-nums">
              {timeStr}
            </span>
            <span className="text-xs text-slate-400 font-sans mt-0.5">{dateStr}</span>
          </div>

          {/* Right — Admin actions */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <span className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 font-sans">
                  <Shield size={12} className="text-amber-500" />
                  Admin
                </span>
                <button
                  onClick={onAdminClick}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100/80 transition-all duration-200"
                >
                  <Settings size={13} />
                  <span className="hidden sm:inline">Manage</span>
                </button>
                <button
                  onClick={onLogout}
                  className="px-3 py-1.5 rounded-lg text-xs font-sans font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-100/80 transition-all duration-200"
                >
                  Sign out
                </button>
              </>
            ) : (
              <button
                onClick={onAdminClick}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-100/60 transition-all duration-200"
              >
                <Shield size={13} />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile time */}
        <div className="flex md:hidden justify-center pb-2">
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {timeStr} · {dateStr}
          </span>
        </div>
      </div>
    </motion.nav>
  );
}
