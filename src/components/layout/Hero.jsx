import { motion } from "framer-motion";
import { useDateTime } from "../../hooks/useDateTime";

function getGreeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export default function Hero() {
  const { now } = useDateTime();
  const greeting = getGreeting(now.getHours());

  return (
    <section className="relative pt-28 pb-10 px-4 overflow-hidden">
      {/* Subtle ambient glow — gold */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-40 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(217,119,6,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center"
        >
          {/* Greeting badge — gold */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{
              background: "rgba(217,119,6,0.06)",
              border: "1px solid rgba(217,119,6,0.15)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-soft"
              style={{ background: "#d97706" }}
            />
            <span className="text-xs font-sans font-medium tracking-wide" style={{ color: "#b45309" }}>
              {greeting} — Internal Workspace
            </span>
          </motion.div>

          {/* Logo image centered */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex justify-center mb-5"
          >
            <img
              src="/logo-sampingan.png"
              alt="Glory8"
              className="h-10 sm:h-12 w-auto object-contain opacity-90"
              onError={(e) => { e.target.style.display = "none"; }}
            />
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 leading-tight mb-3 tracking-tight"
          >
            Glory8{" "}
            <span className="text-slate-500 font-medium">
              Internal Workspace
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm sm:text-base text-slate-400 font-sans font-normal max-w-xl mx-auto leading-relaxed"
          >
            Centralized access portal for all internal company systems and operational tools.
          </motion.p>
        </motion.div>
      </div>

      {/* Thin divider line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(217,119,6,0.25), transparent)",
        }}
      />
    </section>
  );
}
