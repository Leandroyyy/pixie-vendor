/* eslint-disable @typescript-eslint/no-explicit-any */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3333";

export class ApiError extends Error {
  public status: number;
  public data: any;

  constructor(status: number, data: any) {
    super(data?.message || `API Error: ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export function getSession() {
  const data = localStorage.getItem("pixie-vendor-session");
  return data ? JSON.parse(data) : null;
}

export function setSession(session: any) {
  localStorage.setItem("pixie-vendor-session", JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem("pixie-vendor-session");
}

let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {},
): Promise<any> {
  const session = getSession();

  const headers = new Headers(options.headers);
  if (session?.accessToken) {
    headers.set("Authorization", `Bearer ${session.accessToken}`);
  }
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (
    response.status === 401 &&
    session?.refreshToken &&
    endpoint !== "/api/seller/refresh"
  ) {
    if (!isRefreshing) {
      isRefreshing = true;
      refreshPromise = fetch(`${API_BASE_URL}/api/seller/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: session.refreshToken }),
      })
        .then(async (res) => {
          if (!res.ok) throw new Error("Refresh failed");
          const data = await res.json();
          setSession({
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
          });
          return data.accessToken;
        })
        .catch((err) => {
          clearSession();
          throw err;
        })
        .finally(() => {
          isRefreshing = false;
          refreshPromise = null;
        });
    }

    try {
      const newToken = await refreshPromise;
      // Retry the original request with new token
      headers.set("Authorization", `Bearer ${newToken}`);
      const retryResponse = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });
      return handleResponse(retryResponse);
    } catch {
      // Refresh failed, let the app handle logout
      throw new ApiError(401, {
        message: "Sessão expirada. Faça login novamente.",
      });
    }
  }

  return handleResponse(response);
}

async function handleResponse(response: Response) {
  if (response.status === 204) {
    return null;
  }

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }

  return data;
}
