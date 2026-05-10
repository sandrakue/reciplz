import { getSession } from "next-auth/react";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

interface ApiOptions extends Omit<RequestInit, "body" | "headers"> {
  body?: unknown;
  headers?: Record<string, string>;
  skipAuth?: boolean;
}

export async function api<T>(
  path: string,
  options: ApiOptions = {}
): Promise<T> {
  const { body, headers, skipAuth, ...rest } = options;

  const requestHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (!skipAuth) {
    const session = await getSession();
    if (session?.accessToken) {
      requestHeaders["Authorization"] = `Bearer ${session.accessToken}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
    ...rest,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({
      message: response.statusText,
    }));
    throw new Error(error.message || `API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
