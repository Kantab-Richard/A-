import { absoluteUrl } from "@/lib/utils";

const backendBaseUrl =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_BACKEND_API_URL ||
  "http://localhost:4000/api/v1";

export function hasBackendApi() {
  return Boolean(backendBaseUrl);
}

export function getBackendApiUrl(path: string) {
  return `${backendBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function backendFetch<T>(
  path: string,
  init?: RequestInit & { next?: NextFetchRequestConfig; accessToken?: string },
): Promise<T> {
  const method = (init?.method ?? "GET").toUpperCase();
  const isCacheableRead = method === "GET" && !init?.accessToken;

  const response = await fetch(getBackendApiUrl(path), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.accessToken ? { Authorization: `Bearer ${init.accessToken}` } : {}),
      ...(init?.headers ?? {}),
    },
    cache: init?.cache ?? (isCacheableRead ? "force-cache" : "no-store"),
    next: init?.next ?? (isCacheableRead ? { revalidate: 300 } : undefined),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Backend request failed (${response.status}): ${text}`);
  }

  return response.json() as Promise<T>;
}

export async function backendSessionLogin(email: string, password: string) {
  return backendFetch<{ success: boolean; data: { token: string; user: { id: string; name: string; email: string; role: "admin" | "editor" | "student" | "user"; status?: "active" | "suspended" } } }>(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify({ email, password }),
    },
  );
}

export async function backendRegister(input: { name: string; email: string; password: string }) {
  return backendFetch<{ success: boolean; data: { id: string; name: string; email: string; role: "admin" | "editor" | "student" | "user"; status?: "active" | "suspended" } }>(
    "/auth/register",
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}

export { absoluteUrl };
