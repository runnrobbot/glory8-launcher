import { useState, useEffect, useRef, useCallback } from "react";

const SESSION_KEY = "glory8_splash_v1";
const TOTAL_DURATION = 2400; // ms sebelum mulai exit
const EXIT_DURATION  = 380;  // ms durasi fade-out

export default function LogoSplash() {
  // mounted = overlay ada di DOM; exiting = sedang fade-out
  const [mounted,  setMounted]  = useState(false);
  const [exiting,  setExiting]  = useState(false);
  const timers = useRef([]);

  // Bersihkan semua timer sekaligus
  function clearAll() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }

  const dismiss = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setExiting(true);
    timers.current.push(
      setTimeout(() => setMounted(false), EXIT_DURATION)
    );
  }, []);

  useEffect(() => {
    // Cek session — hanya tampilkan sekali per tab
    if (sessionStorage.getItem(SESSION_KEY)) return;
    sessionStorage.setItem(SESSION_KEY, "1");

    setMounted(true);

    // Auto dismiss setelah TOTAL_DURATION
    const t = setTimeout(dismiss, TOTAL_DURATION);
    timers.current.push(t);

    return () => {
      clearTimeout(t);
    };
  }, [dismiss]);

  if (!mounted) return null;

  return (
    <>
      <style>{`
        @keyframes splashBar {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes splashFadeIn {
          from { opacity: 0; transform: scale(0.82) translateY(22px); }
          to   { opacity: 1; transform: scale(1)    translateY(0px);  }
        }
      `}</style>

      {/* Overlay backdrop */}
      <div
        onClick={dismiss}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(248,250,252,0.93)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          // Fade-out saat exiting, fade-in via CSS animation pada card
          transition: `opacity ${EXIT_DURATION}ms ease`,
          opacity: exiting ? 0 : 1,
          cursor: "default",
        }}
      >
        {/* Glow */}
        <div style={{
          position: "absolute",
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(217,119,6,0.13) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Card */}
        <div style={{
          background: "rgba(255,255,255,0.97)",
          border: "1px solid rgba(217,119,6,0.2)",
          borderRadius: 22,
          padding: "38px 52px",
          boxShadow: "0 4px 24px rgba(217,119,6,0.11), 0 24px 64px rgba(0,0,0,0.09)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          minWidth: 220,
          // Entry animation via keyframe — tidak bergantung pada state
          animation: "splashFadeIn 0.55s cubic-bezier(0.16,1,0.3,1) forwards",
        }}>
          {/* Logo */}
          <img
            src="/logo-sampingan.png"
            alt="Glory8"
            style={{
              height: 62,
              width: "auto",
              objectFit: "contain",
              filter: "drop-shadow(0 3px 12px rgba(217,119,6,0.22))",
            }}
            onError={(e) => { e.target.style.display = "none"; }}
          />

          {/* Text */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 17,
              color: "#1e293b",
              letterSpacing: "-0.02em",
            }}>
              Glory8
            </span>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 10,
              fontWeight: 500,
              color: "#b45309",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}>
              Internal Workspace
            </span>
          </div>

          {/* Loading bar */}
          <div style={{
            width: "100%",
            height: 2,
            background: "rgba(217,119,6,0.1)",
            borderRadius: 2,
            overflow: "hidden",
            marginTop: 4,
          }}>
            <div style={{
              height: "100%",
              width: "100%",
              background: "linear-gradient(90deg, #d97706, #fbbf24)",
              borderRadius: 2,
              transformOrigin: "left center",
              // Durasi bar sedikit lebih pendek dari TOTAL_DURATION
              animation: `splashBar ${TOTAL_DURATION - 300}ms cubic-bezier(0.4,0,0.2,1) forwards`,
            }} />
          </div>
        </div>
      </div>
    </>
  );
}
