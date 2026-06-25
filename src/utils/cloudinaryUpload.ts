// Cloudinary unsigned upload helper.
// Uploads a file directly from the browser using an UNSIGNED upload preset.
// No API secret is ever used or stored on the client.
//
// Configure cloudName + uploadPreset in Admin Studio → Upload settings,
// which persists into PortfolioContent.uploadConfig.

import { UploadConfig } from "../data/portfolioContent";

export interface UploadResult {
  ok: boolean;
  url?: string;
  error?: string;
}

const MAX_BYTES = 10 * 1024 * 1024; // 10MB safety cap for browser uploads

export function isUploadConfigured(config?: UploadConfig | null): boolean {
  return Boolean(config && config.cloudName.trim() && config.uploadPreset.trim());
}

export async function uploadToCloudinary(
  file: File,
  config: UploadConfig
): Promise<UploadResult> {
  if (!isUploadConfigured(config)) {
    return { ok: false, error: "Cloudinary belum dikonfigurasi (cloud name / upload preset kosong)." };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, error: `File terlalu besar (maks ${MAX_BYTES / (1024 * 1024)}MB).` };
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${config.cloudName.trim()}/auto/upload`;
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", config.uploadPreset.trim());
  if (config.folder.trim()) {
    form.append("folder", config.folder.trim());
  }

  try {
    const res = await fetch(endpoint, { method: "POST", body: form });
    const data = await res.json();
    if (!res.ok) {
      return { ok: false, error: data?.error?.message || `Upload gagal (HTTP ${res.status}).` };
    }
    const url: string | undefined = data.secure_url || data.url;
    if (!url) {
      return { ok: false, error: "Upload sukses tapi URL tidak ditemukan di response." };
    }
    return { ok: true, url };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Network error saat upload." };
  }
}
