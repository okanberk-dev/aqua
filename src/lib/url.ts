/**
 * Public URL of the site, used for the sitemap, robots.txt and social previews.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://aqua-residence.com).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");
