import fs from "fs";
import path from "path";

async function exportJson() {
  const portfolioModule = await import("../app/data/portfolio.ts");
  const data = portfolioModule.DATA;

  const outDir = path.join(process.cwd(), "public/data");
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const outFile = path.join(outDir, "portfolio.json");
  fs.writeFileSync(outFile, JSON.stringify(data, null, 2), "utf-8");
  console.log(`✅ Exported portfolio data to ${outFile}`);
}

exportJson().catch((err) => {
  console.error("❌ Failed to export JSON:", err);
  process.exit(1);
});
