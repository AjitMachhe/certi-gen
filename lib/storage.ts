import { CertData, defaultCert } from "./types";

const STORAGE_KEY = "dyp_cert_data_v3";

export function loadCert(): CertData {
  if (typeof window === "undefined") return defaultCert;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...defaultCert, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error("Error loading cert data:", e);
  }
  return defaultCert;
}

export function saveCert(data: CertData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Error saving cert data:", e);
  }
}

export function clearCert(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}