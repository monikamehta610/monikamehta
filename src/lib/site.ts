// Canonical site URL. Override at build time with NEXT_PUBLIC_SITE_URL
// (e.g. a custom domain). Defaults to the Cloudflare Pages address shown in the footer.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://monikamehta.pages.dev").replace(/\/$/, "");
