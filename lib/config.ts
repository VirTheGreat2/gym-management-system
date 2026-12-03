export const DEFAULT_GYM_NAME = "JLAB Fitness Gym Portal";
export const DEFAULT_LOGO_URL = "/jlab-logo.svg";
export const DEFAULT_THEME_COLOR = "#EF4444";

export function getSafeLogoUrl(url: string | null | undefined): string {
  if (!url || url.trim() === '' || url === '/' || (typeof window !== 'undefined' && (url === window.location.href || url === window.location.origin))) {
    return DEFAULT_LOGO_URL;
  }
  return url;
}
