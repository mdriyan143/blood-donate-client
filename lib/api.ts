import { authClient } from "./auth-client";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly fields?: Record<string, string>,
  ) {
    super(message);
  }
}

let cached: { token: string; expiresAt: number } | undefined;

export const clearToken = () => {
  cached = undefined;
};

/** JWT for private APIs, fetched with the session cookie and reused until it nearly expires. */
async function getToken(): Promise<string | undefined> {
  if (cached && cached.expiresAt > Date.now() + 30_000) return cached.token;
  const { data } = await authClient.token();
  if (!data?.token) return undefined;
  const payload = JSON.parse(atob(data.token.split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/"))) as { exp: number };
  cached = { token: data.token, expiresAt: payload.exp * 1000 };
  return cached.token;
}

interface Options {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
  signal?: AbortSignal;
}

export async function api<T>(path: string, { method = "GET", body, auth = false, signal }: Options = {}): Promise<T> {
  const headers: Record<string, string> = {};
  const isForm = body instanceof FormData;
  if (body !== undefined && !isForm) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`/api${path}`, {
    method,
    headers,
    signal,
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });

  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    if (response.status === 401) clearToken();
    throw new ApiError(response.status, data?.message ?? "The server could not be reached. Try again.", data?.details);
  }
  return data as T;
}

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Try again.";
