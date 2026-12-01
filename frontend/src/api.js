// Mode satu link, kalau VITE_API_URL tidak diisi, frontend memanggil /api di origin yang sama
// (backend yang menyajikan frontend ini juga). Untuk dev terpisah, isi VITE_API_URL di .env.
const API_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('chebymart_token');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request gagal (${res.status})`);
  return data;
}

export const api = {
  getProducts: (search, category) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    const qs = params.toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  getProduct: (id) => request(`/products/${id}`),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/me'),
  checkout: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  trackOrder: (code) => request(`/orders/track?code=${encodeURIComponent(code)}`),
  adminOrders: () => request('/admin/orders'),
  adminUsers: () => request('/admin/users'),
};

export { API_URL };
