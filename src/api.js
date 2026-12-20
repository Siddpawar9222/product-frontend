// Read API URL from Vite environment configuration
const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/products`;

// Shared helper: send request, throw a readable error if the server says no.
async function request(url, options) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(Object.values(body).join(", ") || "Request failed");
  }

  return response.status === 204 ? null : response.json();
}

export const getProducts = () => request(BASE_URL);

export const createProduct = (product) =>
  request(BASE_URL, { method: "POST", body: JSON.stringify(product) });

export const updateProduct = (id, product) =>
  request(`${BASE_URL}/${id}`, { method: "PUT", body: JSON.stringify(product) });

export const deleteProduct = (id) =>
  request(`${BASE_URL}/${id}`, { method: "DELETE" });