import { fetchWithAuth } from "./fetchWithAuth";

const BASE_URL = "http://localhost:5000/api/auth";

export const registerUser = async (data) => {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Щось пішло не так");
  return json;
};

export const loginUser = async (data) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include", 
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Щось пішло не так");

  localStorage.setItem("accessToken", json.accessToken); 
  return json.user;
};

export const refreshToken = async () => {
  try {
    const res = await fetch(`${BASE_URL}/refresh`, {
      method: "POST",
      credentials: "include", 
    });
    if (!res.ok) throw new Error("Не вдалося оновити токен");
    const data = await res.json();
    localStorage.setItem("accessToken", data.accessToken);
    return data.accessToken;
  } catch (err) {
    localStorage.removeItem("accessToken");
    return null;
  }
};

export const getMe = async () => {
  return fetchWithAuth(`${BASE_URL}/me`);
};

export const logoutUser = async () => {
  try {
    await fetchWithAuth(`${BASE_URL}/logout`, { method: "POST" });
  } finally {
    localStorage.removeItem("accessToken");
  }
};
