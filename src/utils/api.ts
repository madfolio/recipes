const apiBase = (import.meta.env.VITE_API_BASE_URL ?? "").trim().replace(/\/$/, "");
// Keep the existing development API; a static production build needs no server.
export const usesPlannerApi = Boolean(apiBase) || import.meta.env.DEV;
export function toApiUrl(path: string): string {
  const normalized = "/" + path.replace(/^\/+/, "");
  return (apiBase || `http://${window.location.hostname || "localhost"}:4000`) + normalized;
}
export function assetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^(\.\/|\/)+/, "");
}
