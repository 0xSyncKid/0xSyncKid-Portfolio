import fs from "fs";
import path from "path";

// 1. Auto-load environment variables from .env.local or .env
function loadEnv() {
  const envFiles = [".env.local", ".env"];
  for (const file of envFiles) {
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, "utf-8");
      for (const line of content.split("\n")) {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
          const key = match[1];
          let value = match[2] || "";
          if (value.startsWith('"') && value.endsWith('"'))
            value = value.slice(1, -1);
          if (value.startsWith("'") && value.endsWith("'"))
            value = value.slice(1, -1);
          if (!process.env[key]) process.env[key] = value;
        }
      }
    }
  }
}

loadEnv();

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

if (!url || !token) {
  console.error(
    "❌ Error: UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN missing in .env.local\nAdd them to .env.local to pull live production data."
  );
  process.exit(1);
}

async function sync() {
  console.log("🔄 Connecting to Upstash Redis to fetch latest production data...");

  try {
    const res = await fetch(`${url}/get/portfolio_data`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      console.error("❌ Failed to query Upstash Redis:", await res.text());
      process.exit(1);
    }

    const json = await res.json();
    if (!json.result) {
      console.log(
        "ℹ️ No remote data override found in Redis. Your local code is already up-to-date with production."
      );
      return;
    }

    const data =
      typeof json.result === "string" ? JSON.parse(json.result) : json.result;

    const targetPath = path.join(process.cwd(), "app/data/portfolio.ts");

    const tsContent = `// Auto-synced from production workbench on ${new Date().toLocaleString()}
export interface SkillPill {
  name: string;
  isDailyDriver?: boolean;
}

export interface ToolkitGroup {
  number: string;
  title: string;
  icon: string;
  items: SkillPill[];
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  year: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  logo?: string;
}

export interface CompanyLogo {
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface NavItem {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  number: string;
}

export interface SocialItem {
  id: string;
  name: string;
  handle: string;
  href: string;
  cursorText?: string;
  isExternal?: boolean;
}

export interface BentoToolkitItem {
  name: string;
  icon: string;
}

export interface AboutCard {
  id: string;
  title: string;
  description: string;
}

export const RESUME_URL = ${JSON.stringify(data.personal.resumeUrl)};

export const DATA = ${JSON.stringify(data, null, 2)};

export type PortfolioData = typeof DATA;
`;

    fs.writeFileSync(targetPath, tsContent, "utf-8");
    console.log(
      "✅ Successfully synced production data into app/data/portfolio.ts!"
    );
    console.log("Tip: Run `git diff app/data/portfolio.ts` to inspect the synced changes.");
  } catch (err) {
    console.error("❌ Sync failed:", err);
    process.exit(1);
  }
}

sync();
