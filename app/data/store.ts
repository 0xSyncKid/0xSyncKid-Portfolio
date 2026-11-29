import { DATA as localData, type PortfolioData } from "./portfolio";

/**
 * Deep-merges remote JSON with local fallback data.
 * - Remote arrays (like projects.items, skills, companies) override local arrays.
 * - Nested objects (like hero, personal, about) merge keys.
 * - Missing fields in remote JSON seamlessly use local defaults.
 */
function mergePortfolioData(
  local: PortfolioData,
  remote: Partial<PortfolioData>
): PortfolioData {
  if (!remote || typeof remote !== "object") return local;

  const result = { ...local } as Record<string, unknown>;

  for (const key of Object.keys(remote)) {
    const remoteVal = (remote as Record<string, unknown>)[key];
    const localVal = (local as Record<string, unknown>)[key];

    if (remoteVal === undefined || remoteVal === null) continue;

    if (Array.isArray(remoteVal)) {
      result[key] = remoteVal;
    } else if (
      typeof remoteVal === "object" &&
      typeof localVal === "object" &&
      !Array.isArray(localVal) &&
      localVal !== null
    ) {
      result[key] = {
        ...localVal,
        ...remoteVal,
      };
    } else {
      result[key] = remoteVal;
    }
  }

  return result as PortfolioData;
}

/**
 * Fetches portfolio and projects data from an external public JSON URL
 * (e.g. raw GitHub URL from a separate public repo) with Next.js ISR edge caching.
 *
 * Environment variables:
 * - PORTFOLIO_DATA_URL: URL to the public raw JSON file
 *   e.g. "https://raw.githubusercontent.com/<username>/<repo>/main/portfolio.json"
 * - PORTFOLIO_REVALIDATE_SECONDS: Background revalidation interval in seconds (default: 60)
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  const remoteUrl =
    process.env.PORTFOLIO_DATA_URL ||
    process.env.NEXT_PUBLIC_PORTFOLIO_DATA_URL;

  if (remoteUrl) {
    try {
      const revalidateSec = Number(
        process.env.PORTFOLIO_REVALIDATE_SECONDS || 60
      );

      const res = await fetch(remoteUrl, {
        next: {
          revalidate: isNaN(revalidateSec) ? 60 : revalidateSec,
          tags: ["portfolio_data"],
        },
      });

      if (res.ok) {
        const json = await res.json();
        return mergePortfolioData(localData as unknown as PortfolioData, json);
      } else {
        console.warn(
          `[Portfolio] Could not fetch remote JSON (${res.status} ${res.statusText}) from ${remoteUrl}. Falling back to local data.`
        );
      }
    } catch (err) {
      console.warn(
        `[Portfolio] Network error fetching remote JSON from ${remoteUrl}. Falling back to local data:`,
        err
      );
    }
  }

  // Fallback to static codebase defaults
  return localData as unknown as PortfolioData;
}
