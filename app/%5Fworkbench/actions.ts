"use server";

import { cookies } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";
import { type PortfolioData } from "@/app/data";

const AUTH_COOKIE = "workbench_auth_token";
const SESSION_VAL = "authorized_workbench_session";

export async function checkAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE)?.value === SESSION_VAL;
}

export async function login(
  password: string
): Promise<{ success: boolean; error?: string }> {
  const expectedPassword = process.env.WORKBENCH_PASSWORD || "admin123";
  if (!password || password !== expectedPassword) {
    return {
      success: false,
      error: "Invalid password. Check WORKBENCH_PASSWORD in your environment.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, SESSION_VAL, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });

  return { success: true };
}

export async function logout(): Promise<{ success: boolean }> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
  return { success: true };
}

export async function getStorageInfo(): Promise<{
  isRedisConfigured: boolean;
  defaultPasswordActive: boolean;
}> {
  return {
    isRedisConfigured: Boolean(
      process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ),
    defaultPasswordActive: !process.env.WORKBENCH_PASSWORD,
  };
}

export async function savePortfolioData(
  newData: PortfolioData
): Promise<{ success: boolean; error?: string; timestamp?: number }> {
  const isAuth = await checkAuth();
  if (!isAuth) {
    return { success: false, error: "Unauthorized. Please log in again." };
  }

  // 1. Save to Upstash Redis if available in cloud production
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const res = await fetch(`${redisUrl}/set/portfolio_data`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(JSON.stringify(newData)),
      });

      if (!res.ok) {
        console.error("Upstash Redis write error:", await res.text());
      }
    } catch (e) {
      console.error("Failed to write to Upstash Redis:", e);
    }
  }

  // 2. Trigger immediate on-demand cache revalidation
  try {
    revalidatePath("/");
    revalidateTag("portfolio_data", "default");
  } catch (e) {
    console.warn("Revalidation warning:", e);
  }

  return {
    success: true,
    timestamp: Date.now(),
  };
}

export async function resetToDefault(): Promise<{
  success: boolean;
  error?: string;
}> {
  const isAuth = await checkAuth();
  if (!isAuth) {
    return { success: false, error: "Unauthorized." };
  }

  // Clear Redis override if configured
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      await fetch(`${redisUrl}/del/portfolio_data`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
        },
      });
    } catch (e) {
      console.error("Failed to delete Upstash Redis key:", e);
    }
  }

  try {
    revalidatePath("/");
    revalidateTag("portfolio_data", "default");
  } catch {
    // Non-fatal
  }

  return { success: true };
}
