const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const body = await response.text();

  let data;
  try {
    data = body ? JSON.parse(body) : {};
  } catch {
    data = { detail: body };
  }

  if (!response.ok) {
    throw new Error(data.detail || `Request failed with status ${response.status}`);
  }

  return data;
}

export function askQuestion(query, limit = 5) {
  return request("/answers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, limit }),
  });
}

export function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);

  return request("/documents?owner_id=demo-user", {
    method: "POST",
    body: formData,
  });
}