import { refreshToken } from "./auth.api";

export async function fetchWithAuth(url, options = {}) {
  let token = localStorage.getItem("accessToken");

  const fetchOptions = {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: token ? `Bearer ${token}` : undefined,
    },
    credentials: "include", 
  };

  let res = await fetch(url, fetchOptions);

  if (res.status === 401) {
    token = await refreshToken();
    if (!token) throw new Error("Не авторизований");

    res = await fetch(url, {
      ...fetchOptions,
      headers: {
        ...(fetchOptions.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    });
  }

  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new Error(json.message || "Щось пішло не так");
  }

  return res.json();
}
