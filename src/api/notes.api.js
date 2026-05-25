import { fetchWithAuth } from "./fetchWithAuth";

const BASE_URL = "http://localhost:5000/api/notes";

export const getNotes = async () => {
  return fetchWithAuth(BASE_URL);
};

export const getNoteById = async (id) => {
  return fetchWithAuth(`${BASE_URL}/${id}`);
};

export const createNote = async (data) => {
  return fetchWithAuth(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const updateNote = async (id, data) => {
  return fetchWithAuth(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const deleteNote = async (id) => {
  return fetchWithAuth(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};
