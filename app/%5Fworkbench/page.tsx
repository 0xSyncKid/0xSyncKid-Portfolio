import { Suspense } from "react";
import type { Metadata } from "next";
import { getPortfolioData } from "@/app/data";
import { checkAuth, getStorageInfo } from "./actions";
import { WorkbenchClient } from "./workbench-client";

export const metadata: Metadata = {
  title: "Workbench | Private Studio",
  description: "Private portfolio content manager.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

async function WorkbenchContent() {
  const [data, isAuth, storageInfo] = await Promise.all([
    getPortfolioData(),
    checkAuth(),
    getStorageInfo(),
  ]);

  return (
    <WorkbenchClient
      initialData={data}
      initialAuth={isAuth}
      storageInfo={storageInfo}
    />
  );
}

export default function WorkbenchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#f8f7f3] text-zinc-900">
          <div className="p-8 rounded-2xl bg-white border border-black/10 shadow-sm flex items-center gap-3">
            <span className="w-4 h-4 rounded-full border-2 border-zinc-900 border-t-transparent animate-spin" />
            <span className="text-sm font-medium">Loading Workbench...</span>
          </div>
        </div>
      }
    >
      <WorkbenchContent />
    </Suspense>
  );
}

