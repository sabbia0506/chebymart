import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { formatPrice } from '../components/ProductCard';

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.adminOrders(), api.adminUsers()])
      .then(([ordersRes, usersRes]) => {
        setOrders(ordersRes.orders);
        setUsers(usersRes.users);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <main className="container"><p>Memuat data admin...</p></main>;

  if (error) {
    return (
      <main className="container">
        <h1>Admin Dashboard</h1>
        <p className="error-text">{error}</p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Admin Dashboard</h1>

      <section>
        <h2>Semua Pesanan ({orders.length})</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode</th><th>Nama</th><th>Email</th><th>Alamat</th><th>Total</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.order_code}</td>
                  <td>{o.customer_name}</td>
                  <td>{o.customer_email}</td>
                  <td>{o.customer_address}</td>
                  <td>{formatPrice(o.total_price)}</td>
                  <td>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Semua User ({users.length})</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>Nama</th><th>Email</th><th>Role</th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
