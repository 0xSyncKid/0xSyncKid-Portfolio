import { DATA as localData, type PortfolioData } from "./portfolio";

export interface PortfolioDataWithMeta extends PortfolioData {
  _meta?: {
    source: "remote" | "local";
    url?: string;
  };
}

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
 * Normalizes remote URLs:
 * If a user provides a GitHub webpage link (e.g. https://github.com/user/repo/blob/branch/file.json),
 * it automatically converts it to the raw content URL (https://raw.githubusercontent.com/user/repo/branch/file.json).
 */
export function normalizeRemoteUrl(url: string): string {
  const trimmed = url.trim();
  const ghBlobRegex =
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/;
  const match = trimmed.match(ghBlobRegex);
  if (match) {
    const [, owner, repo, branch, path] = match;
    return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}`;
  }
  return trimmed;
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
export async function getPortfolioData(): Promise<PortfolioDataWithMeta> {
  const rawRemoteUrl =
    process.env.PORTFOLIO_DATA_URL ||
    process.env.NEXT_PUBLIC_PORTFOLIO_DATA_URL;

  const remoteUrl = rawRemoteUrl ? normalizeRemoteUrl(rawRemoteUrl) : undefined;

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
        console.log(`[Portfolio] ✅ Successfully loaded remote data from: ${remoteUrl}`);
        const merged = mergePortfolioData(localData as unknown as PortfolioData, json);
        return {
          ...merged,
          _meta: {
            source: "remote",
            url: remoteUrl,
          },
        };
      } else {
        console.warn(
          `[Portfolio] ⚠️ Could not fetch remote JSON (${res.status} ${res.statusText}) from ${remoteUrl}. Using local fallback.`
        );
      }
    } catch (err) {
      console.warn(
        `[Portfolio] ⚠️ Network error fetching remote JSON from ${remoteUrl}. Using local fallback:`,
        err
      );
    }
  } else {
    console.log("[Portfolio] ℹ️ PORTFOLIO_DATA_URL is not set. Using local fallback data.");
  }

  // Fallback to static codebase defaults
  return {
    ...(localData as unknown as PortfolioData),
    _meta: {
      source: "local",
      url: "local:app/data/portfolio.ts",
    },
  };
}
