import { DATA as localData, type PortfolioData } from "./portfolio";

/**
 * Loads portfolio data with a multi-tier resolution:
 * 1. Upstash Redis / Vercel KV (if UPSTASH_REDIS_REST_URL & TOKEN exist)
 * 2. Static fallback: app/data/portfolio.ts (guaranteed zero failure)
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  // Check Upstash Redis / Vercel KV in cloud production
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const res = await fetch(`${redisUrl}/get/portfolio_data`, {
        headers: {
          Authorization: `Bearer ${redisToken}`,
        },
        next: { tags: ["portfolio_data"], revalidate: 3600 },
      });

      if (res.ok) {
        const json = await res.json();
        if (json.result) {
          const parsed =
            typeof json.result === "string"
              ? JSON.parse(json.result)
              : json.result;
          return { ...localData, ...parsed } as PortfolioData;
        }
      }
    } catch (e) {
      console.warn("Could not load from remote store, using fallback:", e);
    }
  }

  // Fallback to static portfolio.ts
  return localData as unknown as PortfolioData;
}
