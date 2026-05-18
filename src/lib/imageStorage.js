/**
 * Upload icon ke Cloudinary unsigned upload.
 * URL hasil upload disimpan di Firestore field `iconUrl` pada dokumen system.
 * Semua pengunjung bisa lihat icon yang sama karena URL tersimpan di cloud.
 *
 * Cloudinary config:
 *   Cloud name  : dfxpltd13
 *   Upload preset: glory8-launcer  (unsigned)
 */

const CLOUD_NAME = "dfxpltd13";
const UPLOAD_PRESET = "glory8-launcer";
const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

/**
 * Upload file ke Cloudinary, return secure_url string.
 * @param {File} file
 * @param {string} systemId  — dipakai sebagai public_id agar mudah di-overwrite
 * @returns {Promise<string>} URL gambar
 */
export async function uploadIconToCloudinary(file, systemId) {
  if (!file) throw new Error("No file provided");
  if (file.size > 1024 * 1024) throw new Error("Gambar terlalu besar. Maksimal 1MB.");

  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", UPLOAD_PRESET);
  form.append("public_id", `glory8_icons/${systemId}`);

  const res = await fetch(UPLOAD_URL, { method: "POST", body: form });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || "Upload gagal. Coba lagi.");
  }

  const data = await res.json();
  // Kembalikan URL bersih — jangan tambahkan query string di sini
  // karena URL ini akan disimpan ke Firestore.
  // Cache-busting dilakukan di komponen saat render (bukan di storage).
  return data.secure_url;
}

/**
 * Legacy shim — dulu icon disimpan di localStorage.
 * Sekarang icon ada di Firestore field `iconUrl`.
 * Fungsi ini dipertahankan agar tidak ada import error,
 * tapi seharusnya tidak dipanggil lagi.
 */
export function getIconFromLocal(_systemId) {
  return null;
}

export function deleteIconFromLocal(_systemId) {
  // no-op — Cloudinary asset dihapus otomatis lewat delete system di Firestore
}
