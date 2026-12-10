import type { UrlRequest, UrlResponse } from "../types/url.types";
const API_BASE = "http://localhost:8080/api";

export async function createShortUrl(
  payload: UrlRequest,
  token?: string | null
): Promise<UrlResponse> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}/shorten`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || "Failed to shorten URL");
  }

  return res.json();
}

export async function getMyUrls(token: string): Promise<UrlResponse[]> {
  const res = await fetch(`${API_BASE}/my-urls`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch your URLs");
  }

  return res.json();
}