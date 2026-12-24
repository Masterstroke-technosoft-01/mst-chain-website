/** Canonical site origin, without a trailing slash. Override with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mstchain.com").replace(/\/+$/, "");
