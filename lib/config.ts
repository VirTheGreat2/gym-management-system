export const DEFAULT_GYM_NAME = "JLAB Fitness Gym Portal";
export const DEFAULT_LOGO_URL = "/jlab-logo.svg";
export const DEFAULT_THEME_COLOR = "#EF4444";

export function getSafeLogoUrl(url: string | null | undefined): string {
  console.log("[getSafeLogoUrl] Inspecting raw URL:", url);
  if (!url || typeof url !== 'string' || url.trim() === '' || url === '/' || url.includes('page.tsx') || url.includes('app/') || (typeof window !== 'undefined' && (url === window.location.href || url === window.location.origin))) {
    console.warn("[getSafeLogoUrl] Invalid or dangerous logo URL detected, falling back to default:", url);
    return DEFAULT_LOGO_URL;
  }
  const trimmed = url.trim();
  if (!trimmed.startsWith('/') && !trimmed.startsWith('http://') && !trimmed.startsWith('https://') && !trimmed.startsWith('data:')) {
    console.warn("[getSafeLogoUrl] Logo URL does not start with valid prefix, falling back:", trimmed);
    return DEFAULT_LOGO_URL;
  }
  return trimmed;
}
