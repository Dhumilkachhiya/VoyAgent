const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.SITE_URL ||
  (productionDomain ? `https://${productionDomain}` : "http://localhost:3000");

export const SITE_URL = new URL("/", siteUrl).href;
