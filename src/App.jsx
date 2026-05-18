import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/layout/Hero";
import LauncherGrid from "./components/launcher/LauncherGrid";
import Footer from "./components/layout/Footer";
import AdminLoginModal from "./components/ui/AdminLoginModal";
import AdminPanel from "./components/ui/AdminPanel";
import LogoSplash from "./components/ui/LogoSplash";
import { useSystems } from "./hooks/useSystems";
import { useAdminAuth } from "./hooks/useAdminAuth";

export default function App() {
  const { systems, loading, addSystem, updateSystem, deleteSystem, toggleMaintenance } = useSystems();
  const { user, loading: authLoading, error: authError, login, logout } = useAdminAuth();

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const handleAdminClick = () => {
    if (user) {
      setShowAdminPanel(true);
    } else {
      setShowLoginModal(true);
    }
  };

  const handleLogin = async (email, password) => {
    await login(email, password);
    setShowLoginModal(false);
    setShowAdminPanel(true);
  };

  const handleLogout = async () => {
    await logout();
    setShowAdminPanel(false);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(160deg, #ffffff 0%, #f8fafc 40%, #f1f5f9 100%)",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Splash screen — only shows once per session */}
      <LogoSplash />

      <Navbar
        user={user}
        onAdminClick={handleAdminClick}
        onLogout={handleLogout}
      />

      <main>
        <Hero />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <LauncherGrid systems={systems} loading={loading} />
        </motion.div>
      </main>

      <Footer />

      {showLoginModal && (
        <AdminLoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
          error={authError}
        />
      )}

      {showAdminPanel && user && (
        <AdminPanel
          systems={systems}
          onClose={() => setShowAdminPanel(false)}
          onAdd={addSystem}
          onUpdate={updateSystem}
          onDelete={deleteSystem}
          onToggleMaintenance={toggleMaintenance}
        />
      )}
    </div>
  );
}
