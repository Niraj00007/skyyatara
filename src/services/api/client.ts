/**
 * Strapi API Client & Utility Layer
 *
 * Centralizes all communication with the Strapi Headless CMS.
 * Distinguishes between internal container networking (CMS_INTERNAL_URL/STRAPI_API_URL)
 * on the server-side, and public browser URLs (NEXT_PUBLIC_STRAPI_URL) on the client-side.
 */

export const PUBLIC_STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_API_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:1337" : "");

export const INTERNAL_STRAPI_URL =
  process.env.CMS_INTERNAL_URL ||
  process.env.STRAPI_API_URL ||
  PUBLIC_STRAPI_URL;

const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

/**
 * Gets the appropriate base URL depending on whether the call
 * is executing server-side (Node.js) or client-side (Browser).
 */
export function getStrapiBaseUrl(): string {
  if (typeof window === "undefined") {
    // Server-side (SSR / Server Component): use internal Docker service URL if available
    return INTERNAL_STRAPI_URL.replace(/\/$/, "");
  }
  // Client-side (Browser): must use browser-resolvable public URL
  return PUBLIC_STRAPI_URL.replace(/\/$/, "");
}

/**
 * Normalizes media URLs returned by Strapi.
 * Strapi uploads start with "/uploads/...".
 * Browser downloads media, so use PUBLIC_STRAPI_URL.
 */
export function getStrapiMediaUrl(url: string | null | undefined): string {
  if (!url) return "/images/globe-map-india.jpg";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  if (url.startsWith("/")) {
    if (url.startsWith("/images/") || url.startsWith("/public/")) {
      return url;
    }
    return `${PUBLIC_STRAPI_URL.replace(/\/$/, "")}${url}`;
  }
  return `${PUBLIC_STRAPI_URL.replace(/\/$/, "")}/${url}`;
}

interface FetchOptions extends RequestInit {
  params?: Record<string, string>;
  timeoutMs?: number;
}

/**
 * Base fetcher for Strapi REST API with timeout and error resilience
 */
export async function strapiFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<{ data: T | null; error: string | null }> {
  const { params, timeoutMs = 5000, ...fetchOptions } = options;
  const baseUrl = getStrapiBaseUrl();
  if (!baseUrl) {
    return { data: null, error: "Strapi CMS is not configured" };
  }

  let url = `${baseUrl}/api/${endpoint.replace(/^\//, "")}`;

  if (params) {
    const searchParams = new URLSearchParams(params);
    url += `?${searchParams.toString()}`;
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(fetchOptions.headers as Record<string, string>),
  };

  if (STRAPI_API_TOKEN) {
    headers["Authorization"] = `Bearer ${STRAPI_API_TOKEN}`;
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const response = await fetch(url, {
      ...fetchOptions,
      headers,
      signal: controller.signal,
      next: { revalidate: 60 }, // Revalidate every minute in Next.js ISR
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      return {
        data: null,
        error: `Strapi API returned HTTP ${response.status}: ${response.statusText}`,
      };
    }

    const json = await response.json();
    return { data: json.data ?? json, error: null };
  } catch (err: unknown) {
    const errorObj = err as Error;
    const message =
      errorObj?.name === "AbortError"
        ? `Strapi API request timed out after ${timeoutMs}ms`
        : errorObj?.message || "Failed to communicate with Strapi CMS";
    return { data: null, error: message };
  }
}
