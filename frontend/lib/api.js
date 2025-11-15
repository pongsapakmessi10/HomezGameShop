const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

async function handleResponse(res) {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message = data?.message || 'Request failed';
    throw new Error(message);
  }
  return data;
}

export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/api/products`, { cache: 'no-store' });
  return handleResponse(res);
}

export async function fetchProduct(id) {
  const res = await fetch(`${API_BASE}/api/products`, { cache: 'no-store' });
  const products = await handleResponse(res);
  return products.find((p) => p._id === id) || null;
}

export async function adminLogin({ username, password }) {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return handleResponse(res);
}

export async function adminRegister({ username, password }) {
  const res = await fetch(`${API_BASE}/api/admin/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return handleResponse(res);
}

export async function createProduct(product, token) {
  const res = await fetch(`${API_BASE}/api/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(product),
  });
  return handleResponse(res);
}

export async function deleteProduct(id, token) {
  const res = await fetch(`${API_BASE}/api/products/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return handleResponse(res);
}

export async function addKeys({ productId, keys }, token) {
  const res = await fetch(`${API_BASE}/api/keys/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ productId, keys }),
  });
  return handleResponse(res);
}

export async function fetchAvailableKeys(productId, token) {
  const res = await fetch(`${API_BASE}/api/keys/${productId}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  return handleResponse(res);
}

export async function fetchOrders(token) {
  const res = await fetch(`${API_BASE}/api/orders`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  return handleResponse(res);
}

export async function buyProduct(payload) {
  const res = await fetch(`${API_BASE}/api/orders/buy`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}
