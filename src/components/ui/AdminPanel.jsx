import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Plus, Trash2, WrenchIcon, Check, ChevronDown,
  ExternalLink, Shield, Save, Loader, Upload, AlertTriangle
} from "lucide-react";
import { AVAILABLE_ICONS, resolveIcon } from "../../lib/icons";
import { uploadIconToCloudinary } from "../../lib/imageStorage";

// ---- Delete Confirm Modal ----
function DeleteConfirmModal({ systemTitle, onConfirm, onCancel }) {
  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)",
      }}
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 8 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        style={{
          background: "white", borderRadius: 16, padding: "28px 28px 22px",
          width: "100%", maxWidth: 360, margin: "0 16px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
          border: "1px solid rgba(0,0,0,0.07)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <AlertTriangle size={20} style={{ color: "#ef4444" }} />
          </div>
          <div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "#1e293b", margin: 0 }}>
              Hapus System?
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#64748b", marginTop: 6, lineHeight: 1.5 }}>
              <span style={{ fontWeight: 600, color: "#334155" }}>"{systemTitle}"</span> akan dihapus permanen dan tidak bisa dikembalikan.
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, width: "100%", marginTop: 4 }}>
            <button
              onClick={onCancel}
              style={{
                flex: 1, padding: "9px 0", borderRadius: 10, border: "1px solid rgba(0,0,0,0.1)",
                background: "white", fontFamily: "'Inter', sans-serif", fontSize: 13,
                fontWeight: 500, color: "#475569", cursor: "pointer",
              }}
            >
              Batal
            </button>
            <button
              onClick={onConfirm}
              style={{
                flex: 1, padding: "9px 0", borderRadius: 10, border: "none",
                background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                fontFamily: "'Inter', sans-serif", fontSize: 13,
                fontWeight: 600, color: "white", cursor: "pointer",
              }}
            >
              Hapus
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Cache-bust URL Cloudinary agar browser tidak pakai gambar lama
function bustCache(url) {
  if (!url) return url;
  return `${url}?v=${Date.now()}`;
}

const CATEGORIES = ["Operations", "Finance", "HR", "IT"];

// ---- Icon Uploader (Cloudinary) ----
function IconUploader({ systemId, currentIconUrl, onUploaded }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const url = await uploadIconToCloudinary(file, systemId);
      // Teruskan URL bersih ke parent (disimpan ke Firestore),
      // tapi tampilkan dengan cache-bust supaya browser langsung refresh
      onUploaded(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div>
      <label className="text-xs font-sans font-medium text-slate-500 block mb-1">
        Custom Icon/Logo
      </label>
      <div className="flex items-center gap-2 flex-wrap">
        {currentIconUrl && (
          <img
            src={bustCache(currentIconUrl)}
            alt="icon"
            className="w-9 h-9 rounded-lg object-cover"
            style={{ border: "1px solid rgba(217,119,6,0.2)" }}
          />
        )}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans text-slate-600 hover:bg-slate-100 transition-all"
          style={{ border: "1px solid rgba(0,0,0,0.1)" }}
        >
          {uploading ? (
            <Loader size={12} className="animate-spin" />
          ) : (
            <Upload size={12} />
          )}
          {uploading ? "Mengupload…" : currentIconUrl ? "Ganti gambar" : "Upload gambar"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />
        <span className="text-xs text-slate-400">Max 1MB · Cloudinary</span>
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
      <p className="text-xs text-slate-400 mt-1">
        Icon tersimpan di cloud — semua pengunjung akan melihat icon yang sama.
      </p>
    </div>
  );
}

// ---- System Row ----
function SystemRow({ system, onToggleMaintenance, onDelete, onUpdate }) {
  const Icon = resolveIcon(system.icon);
  const [editing, setEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editData, setEditData] = useState({
    title: system.title,
    url: system.url,
    description: system.description,
    category: system.category || "Operations",
    icon: system.icon || "Globe",
    iconUrl: system.iconUrl || "",
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onUpdate(system.id, editData);
    setSaving(false);
    setEditing(false);
  };

  // Icon to display: prefer iconUrl from Firestore, dengan cache-bust
  const rawIconUrl = editData.iconUrl || system.iconUrl;
  const displayIcon = rawIconUrl ? bustCache(rawIconUrl) : null;

  return (
    <div
      className="rounded-xl overflow-hidden mb-3"
      style={{
        border: "1px solid rgba(0,0,0,0.07)",
        background: "rgba(255,255,255,0.85)",
      }}
    >
      {/* Header row */}
      <div className="flex items-center gap-3 px-4 py-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden"
          style={{ background: "rgba(217,119,6,0.07)", border: "1px solid rgba(217,119,6,0.12)" }}
        >
          {displayIcon ? (
            <img src={displayIcon} alt={system.title} className="w-full h-full object-cover rounded-lg" />
          ) : (
            <Icon size={14} className="text-amber-500" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-sans font-medium text-slate-700">{system.title}</span>
            {system.maintenance && (
              <span className="text-xs font-sans text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">
                Maintenance
              </span>
            )}
            {system.category && (
              <span className="text-xs font-sans text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                {system.category}
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-slate-400 truncate block">
            {system.url}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <a
            href={system.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
          >
            <ExternalLink size={13} />
          </a>
          <button
            onClick={() => setEditing((v) => !v)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
          >
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${editing ? "rotate-180" : ""}`}
            />
          </button>
          <button
            onClick={() => onToggleMaintenance(system.id, system.maintenance)}
            className={`p-1.5 rounded-lg transition-all ${
              system.maintenance
                ? "text-amber-600 bg-amber-50 hover:bg-amber-100"
                : "text-slate-400 hover:text-amber-600 hover:bg-amber-50"
            }`}
            title="Toggle maintenance mode"
          >
            <WrenchIcon size={13} />
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <DeleteConfirmModal
            systemTitle={system.title}
            onConfirm={() => { setShowDeleteModal(false); onDelete(system.id); }}
            onCancel={() => setShowDeleteModal(false)}
          />
        )}
      </AnimatePresence>

      {/* Edit panel */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div
              className="px-4 pb-4 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3"
              style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}
            >
              {[
                { key: "title", label: "Title", type: "text", placeholder: "System name" },
                { key: "url", label: "URL", type: "url", placeholder: "http://..." },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className="text-xs font-sans font-medium text-slate-500 block mb-1">
                    {label}
                  </label>
                  <input
                    type={type}
                    value={editData[key]}
                    onChange={(e) => setEditData((d) => ({ ...d, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none"
                    style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.08)" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(217,119,6,0.3)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.08)")}
                  />
                </div>
              ))}

              <div>
                <label className="text-xs font-sans font-medium text-slate-500 block mb-1">
                  Category
                </label>
                <select
                  value={editData.category}
                  onChange={(e) => setEditData((d) => ({ ...d, category: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none"
                  style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.08)" }}
                >
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-sans font-medium text-slate-500 block mb-1">
                  Icon (Lucide — fallback jika tidak ada gambar)
                </label>
                <select
                  value={editData.icon}
                  onChange={(e) => setEditData((d) => ({ ...d, icon: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none"
                  style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.08)" }}
                >
                  {AVAILABLE_ICONS.map((i) => <option key={i}>{i}</option>)}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-sans font-medium text-slate-500 block mb-1">
                  Description
                </label>
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData((d) => ({ ...d, description: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none resize-none"
                  style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.08)" }}
                />
              </div>

              {/* Cloudinary Icon Upload */}
              <div className="sm:col-span-2">
                <IconUploader
                  systemId={system.id}
                  currentIconUrl={editData.iconUrl}
                  onUploaded={(url) => setEditData((d) => ({ ...d, iconUrl: url }))}
                />
              </div>

              <div className="sm:col-span-2 flex justify-end gap-2">
                <button
                  onClick={() => setEditing(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-sans text-slate-500 hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-3 py-1.5 rounded-lg text-xs font-sans text-white flex items-center gap-1.5 transition-all"
                  style={{
                    background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                  }}
                >
                  {saving ? <Loader size={11} className="animate-spin" /> : <Save size={11} />}
                  {saving ? "Saving…" : "Save"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---- Add System Form ----
function AddSystemForm({ onAdd, onCancel }) {
  const [data, setData] = useState({
    title: "",
    url: "",
    description: "",
    icon: "Globe",
    category: "Operations",
    iconUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [pendingId, setPendingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.title || !data.url) return;
    setLoading(true);
    const docRef = await onAdd(data);
    setLoading(false);
    if (docRef?.id) {
      setPendingId(docRef.id);
    } else {
      onCancel();
    }
  };

  // Setelah system dibuat, user bisa upload icon langsung
  if (pendingId) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl p-4 mb-4"
        style={{
          background: "rgba(217,119,6,0.03)",
          border: "1px solid rgba(217,119,6,0.12)",
        }}
      >
        <p className="text-sm font-sans font-medium text-slate-700 mb-3">
          ✅ System ditambahkan. Upload icon? (opsional)
        </p>
        <IconUploader
          systemId={pendingId}
          currentIconUrl={data.iconUrl}
          onUploaded={async (url) => {
            // langsung update Firestore dengan iconUrl
            await onAdd.__updateIcon?.(pendingId, url);
            onCancel();
          }}
        />
        <div className="flex justify-end mt-3">
          <button
            onClick={onCancel}
            className="px-3 py-1.5 rounded-lg text-xs font-sans text-slate-500 hover:bg-slate-100 transition-all"
          >
            Lewati
          </button>
        </div>
      </motion.div>
    );
  }

  const inputStyle = { background: "white", border: "1px solid rgba(0,0,0,0.09)" };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl p-4 mb-4"
      style={{
        background: "rgba(217,119,6,0.03)",
        border: "1px solid rgba(217,119,6,0.12)",
      }}
    >
      <h4 className="text-sm font-display font-semibold text-slate-700 mb-3">Add New System</h4>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { key: "title", label: "Title *", type: "text", placeholder: "System name" },
          { key: "url", label: "URL *", type: "url", placeholder: "http://..." },
        ].map(({ key, label, type, placeholder }) => (
          <div key={key}>
            <label className="text-xs font-sans font-medium text-slate-500 block mb-1">
              {label}
            </label>
            <input
              type={type}
              value={data[key]}
              onChange={(e) => setData((d) => ({ ...d, [key]: e.target.value }))}
              placeholder={placeholder}
              required={key === "title" || key === "url"}
              className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "rgba(217,119,6,0.3)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.09)")}
            />
          </div>
        ))}

        <div>
          <label className="text-xs font-sans font-medium text-slate-500 block mb-1">Category</label>
          <select
            value={data.category}
            onChange={(e) => setData((d) => ({ ...d, category: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none"
            style={inputStyle}
          >
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="text-xs font-sans font-medium text-slate-500 block mb-1">Icon</label>
          <select
            value={data.icon}
            onChange={(e) => setData((d) => ({ ...d, icon: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none"
            style={inputStyle}
          >
            {AVAILABLE_ICONS.map((i) => <option key={i}>{i}</option>)}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="text-xs font-sans font-medium text-slate-500 block mb-1">Description</label>
          <textarea
            value={data.description}
            onChange={(e) => setData((d) => ({ ...d, description: e.target.value }))}
            rows={2}
            className="w-full px-3 py-2 rounded-lg text-xs font-sans text-slate-700 outline-none resize-none"
            style={inputStyle}
          />
        </div>

        <div className="sm:col-span-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 rounded-lg text-xs font-sans text-slate-500 hover:bg-slate-100 transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-3 py-1.5 rounded-lg text-xs font-sans text-white flex items-center gap-1.5"
            style={{ background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)" }}
          >
            {loading ? <Loader size={11} className="animate-spin" /> : <Check size={11} />}
            {loading ? "Adding…" : "Add System"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}

// ---- Admin Panel ----
export default function AdminPanel({ systems, onClose, onAdd, onUpdate, onDelete, onToggleMaintenance }) {
  const [showAdd, setShowAdd] = useState(false);

  // Inject updateIcon capability ke onAdd untuk dipakai AddSystemForm
  const onAddWithIconUpdate = Object.assign(onAdd, {
    __updateIcon: (id, iconUrl) => onUpdate(id, { iconUrl }),
  });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-start justify-end p-3 sm:p-4 pt-16 sm:pt-20"
        style={{ background: "rgba(0,0,0,0.12)", backdropFilter: "blur(4px)" }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, x: 24, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="w-full max-w-lg max-h-[calc(100vh-5rem)] rounded-2xl overflow-hidden flex flex-col"
          style={{
            background: "rgba(255,255,255,0.99)",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-4 flex-shrink-0"
            style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}
          >
            <div className="flex items-center gap-2">
              <Shield size={15} className="text-amber-500" />
              <span className="font-display text-sm font-semibold text-slate-800">
                Admin — System Management
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAdd((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-medium text-white transition-all"
                style={{
                  background: showAdd
                    ? "rgba(0,0,0,0.15)"
                    : "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                }}
              >
                <Plus size={12} />
                Add System
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <AnimatePresence>
              {showAdd && (
                <AddSystemForm
                  onAdd={onAddWithIconUpdate}
                  onCancel={() => setShowAdd(false)}
                />
              )}
            </AnimatePresence>

            {systems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-sm font-sans text-slate-400">No systems yet. Add one above.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-sans font-medium text-slate-500 uppercase tracking-wider">
                    {systems.length} System{systems.length !== 1 ? "s" : ""}
                  </span>
                  <span className="text-xs font-sans text-slate-400">
                    Klik <WrenchIcon size={10} className="inline" /> untuk toggle maintenance
                  </span>
                </div>
                {systems.map((system) => (
                  <SystemRow
                    key={system.id}
                    system={system}
                    onToggleMaintenance={onToggleMaintenance}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                  />
                ))}
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
