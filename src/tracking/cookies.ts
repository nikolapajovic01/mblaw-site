// Small first-party cookie helpers for the tracking package (browser only).

export function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  for (const part of document.cookie.split(";")) {
    const item = part.trim();
    if (item.startsWith(prefix)) return item.slice(prefix.length);
  }
  return null;
}

export function writeCookie(name: string, value: string, maxAgeDays: number) {
  if (typeof document === "undefined") return;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${value}; Max-Age=${Math.round(maxAgeDays * 86400)}; Path=/; SameSite=Lax${secure}`;
}

/** Deletes a cookie on this host and on the registrable domain (where GA sets _ga). */
export function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  const expire = "Max-Age=0; Path=/";
  document.cookie = `${name}=; ${expire}`;
  const parts = location.hostname.split(".");
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join(".");
    document.cookie = `${name}=; ${expire}; Domain=${domain}`;
    document.cookie = `${name}=; ${expire}; Domain=.${domain}`;
  }
}

export function cookieNames(): string[] {
  if (typeof document === "undefined") return [];
  return document.cookie
    .split(";")
    .map((part) => part.trim().split("=")[0])
    .filter(Boolean);
}
