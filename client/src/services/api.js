// Backend API configuration
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5001";

// Disable mock responses
const USE_STUB = false;

// Get authentication token
function getAuthToken() {
  return localStorage.getItem("nexora-token");
}

// Helper function for POST requests
async function post(path, body, requiresAuth = false) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (requiresAuth) {
    const token = getAuthToken();

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      data.message || data.error || `Request failed (${res.status})`,
    );
  }

  return data;
}

// Helper function for authenticated requests
async function authenticatedRequest(path, method = "GET", body = null) {
  const headers = {
    Authorization: `Bearer ${getAuthToken()}`,
  };

  if (body !== null) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    ...(body !== null ? { body: JSON.stringify(body) } : {}),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      data.message || data.error || `Request failed (${res.status})`,
    );
  }

  return data;
}

// Search API
export async function searchApi({
  query,
  mode,
  style = "normal",
  history = [],
}) {
  return post("/api/search", { query, mode, style, history }, true);
}

// Study API
export async function studyApi({ topic }) {
  return post("/api/study", { topic }, true);
}

// Compare API
export async function compareApi({ a, b }) {
  return post("/api/compare", { a, b }, true);
}

// PDF Upload API
export async function uploadDocumentApi(file) {
  const formData = new FormData();

  formData.append("file", file);

  const headers = {};
  const token = getAuthToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}/api/document/upload`, {
    method: "POST",
    headers,
    body: formData,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      data.message || data.error || `Upload failed (${res.status})`,
    );
  }

  return data;
}

// Document Question-Answering API
export const askDocumentApi = ({ documentText, question, history = [] }) =>
  post(
    "/api/document/ask",
    {
      documentText,
      question,
      history,
    },
    true,
  );

// Authentication APIs
export async function signupApi({ name, email, password }) {
  return post("/api/auth/signup", { name, email, password });
}

export async function loginApi({ email, password }) {
  return post("/api/auth/login", { email, password });
}

export async function profileApi(token) {
  const res = await fetch(`${API_BASE}/api/auth/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }

  return data;
}

// ===============================
// Persistent History APIs
// ===============================

// Fetch history
export async function fetchHistoryApi() {
  return authenticatedRequest("/api/history");
}

// Save history
export async function saveHistoryApi(historyItem) {
  return authenticatedRequest("/api/history", "POST", historyItem);
}

// Delete one history entry
export async function deleteHistoryApi(id) {
  return authenticatedRequest(`/api/history/${id}`, "DELETE");
}

// Clear all history
export async function clearHistoryApi() {
  return authenticatedRequest("/api/history", "DELETE");
}
