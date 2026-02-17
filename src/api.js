/**
 * Centralized API client for FHNC backend.
 * Base URL is read from VITE_API_BASE_URL (see .env.example).
 */
const getBaseUrl = () =>
  import.meta.env.VITE_API_BASE_URL || "https://fhnc-backend.onrender.com";

export async function getCourses() {
  const res = await fetch(`${getBaseUrl()}/api/Register/courses/`);
  if (!res.ok) throw new Error("Failed to fetch courses");
  return res.json();
}

export async function register(data) {
  const res = await fetch(`${getBaseUrl()}/api/Register/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const text = await res.text();
  let body = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = null;
  }
  if (!res.ok) {
    const message = body?.message || body?.detail || (body && String(body)) || "Registration failed.";
    throw new Error(message);
  }
  return body;
}

export async function getBlogPosts() {
  const res = await fetch(`${getBaseUrl()}/api/blogs/posts/`);
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
}
