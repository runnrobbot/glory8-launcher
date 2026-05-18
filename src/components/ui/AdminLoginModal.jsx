import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, Eye, EyeOff, Loader } from "lucide-react";

export default function AdminLoginModal({ onClose, onLogin, error }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onLogin(email, password);
    } catch {
      // error handled by parent
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "rgba(0,0,0,0.02)",
    border: "1px solid rgba(0,0,0,0.08)",
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.2)", backdropFilter: "blur(4px)" }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-sm rounded-2xl p-6 relative"
          style={{
            background: "rgba(255,255,255,0.99)",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
          }}
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
          >
            <X size={15} />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(217,119,6,0.08)",
                border: "1px solid rgba(217,119,6,0.16)",
              }}
            >
              <Shield size={18} style={{ color: "#d97706" }} />
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-slate-800">Admin Access</h2>
              <p className="text-xs font-sans text-slate-400">Sign in to manage systems</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-sans font-medium text-slate-600 block mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@glory8.com"
                className="w-full px-3 py-2.5 rounded-lg text-sm font-sans text-slate-700 placeholder-slate-400 outline-none transition-all"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "rgba(217,119,6,0.35)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.08)")}
              />
            </div>

            <div>
              <label className="text-xs font-sans font-medium text-slate-600 block mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 pr-10 rounded-lg text-sm font-sans text-slate-700 placeholder-slate-400 outline-none transition-all"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(217,119,6,0.35)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.08)")}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs font-sans text-red-500 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg text-sm font-sans font-medium text-white transition-all duration-200 mt-2 flex items-center justify-center gap-2 disabled:opacity-60"
              style={{
                background: loading
                  ? "rgba(217,119,6,0.6)"
                  : "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                boxShadow: "0 2px 8px rgba(217,119,6,0.28)",
              }}
            >
              {loading ? (
                <>
                  <Loader size={13} className="animate-spin" />
                  Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
