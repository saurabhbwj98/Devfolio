import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Template APIs
export function listTemplates() {
  return API.get("/templates");
}
export function getTemplate(id) {
  return API.get(`/templates/${id}`);
}
export function saveTemplate(data) {
  return API.post("/templates", data);
}
export function deleteTemplate(id) {
  return API.delete(`/templates/${id}`);
}

// Portfolio APIs
export async function savePortfolio(data) {
  const response = await fetch("http://127.0.0.1:8000/api/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to save portfolio");
  }

  return response.json();
}

export async function getPortfolios() {
  const response = await fetch("http://127.0.0.1:8000/api/portfolio");
  return response.json();
}
