"use client";

import { useEffect, useState } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import AdminGuard from '../../../components/AdminGuard';
import { createProduct, deleteProduct, fetchProducts } from '../../../lib/api';
import { useTheme } from '../../../components/ThemeLayout';

export default function AdminProductsPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'ไม่สามารถโหลดรายการสินค้าได้');
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('adminToken');
      await createProduct({
        name: form.name,
        description: form.description,
        price: Number(form.price),
        image: form.image,
      }, token);
      setForm({ name: '', description: '', price: '', image: '' });
      await loadProducts();
    } catch (err) {
      setError(err.message || 'ไม่สามารถสร้างสินค้าได้');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('ต้องการลบสินค้านี้หรือไม่?')) return;
    try {
      const token = localStorage.getItem('adminToken');
      await deleteProduct(id, token);
      await loadProducts();
    } catch (err) {
      alert(err.message || 'ไม่สามารถลบสินค้าได้');
    }
  };

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1
              className={
                isLight
                  ? 'text-xl font-semibold text-slate-900'
                  : 'text-xl font-semibold text-slate-50'
              }
            >
              จัดการสินค้า
            </h1>
            <p
              className={
                isLight
                  ? 'text-xs text-slate-600'
                  : 'text-xs text-slate-400'
              }
            >
              สร้าง แก้ไข และลบสินค้าที่แสดงบนหน้าร้าน
            </p>
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <form
            onSubmit={handleCreate}
            className={
              isLight
                ? 'grid gap-3 rounded-xl border border-slate-200 bg-white p-4 text-xs shadow-sm shadow-slate-200/60 md:grid-cols-4'
                : 'grid gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-xs md:grid-cols-4'
            }
          >
            <input
              name="name"
              placeholder="ชื่อสินค้า"
              required
              value={form.name}
              onChange={handleChange}
              className={
                isLight
                  ? 'rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-accent'
                  : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none focus:border-accent'
              }
            />
            <input
              name="description"
              placeholder="รายละเอียดสินค้า"
              required
              value={form.description}
              onChange={handleChange}
              className={
                isLight
                  ? 'rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-accent'
                  : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none focus:border-accent'
              }
            />
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="ราคา"
              required
              value={form.price}
              onChange={handleChange}
              className={
                isLight
                  ? 'rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-accent'
                  : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none focus:border-accent'
              }
            />
            <input
              name="image"
              placeholder="ลิงก์รูปภาพสินค้า (Image URL)"
              required
              value={form.image}
              onChange={handleChange}
              className={
                isLight
                  ? 'rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-accent'
                  : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none focus:border-accent'
              }
            />
            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded bg-accent px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60 md:col-span-4 md:mt-3 md:w-fit"
            >
              {loading ? 'กำลังสร้างสินค้า...' : 'สร้างสินค้า'}
            </button>
          </form>
          <div
            className={
              isLight
                ? 'overflow-hidden rounded-xl border border-slate-200 bg-white text-xs shadow-sm shadow-slate-200/60'
                : 'overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80 text-xs'
            }
          >
            <table className="min-w-full divide-y divide-slate-800">
              <thead className={isLight ? 'bg-slate-100' : 'bg-slate-900/80'}>
                <tr>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    ชื่อสินค้า
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    ราคา
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    วันที่สร้าง
                  </th>
                  <th className="px-4 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.map((p) => (
                  <tr
                    key={p._id}
                    className={
                      isLight
                        ? 'hover:bg-slate-100'
                        : 'hover:bg-slate-800/40'
                    }
                  >
                    <td className={isLight ? 'px-4 py-2 text-slate-900' : 'px-4 py-2 text-slate-100'}>{p.name}</td>
                    <td className="px-4 py-2 text-emerald-400">{p.price.toFixed(2)} บาท</td>
                    <td className={isLight ? 'px-4 py-2 text-slate-500 text-[0.65rem]' : 'px-4 py-2 text-slate-400 text-[0.65rem]'}>
                      {p.createdAt ? new Date(p.createdAt).toLocaleString() : '-'}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="rounded bg-red-500/80 px-3 py-1 text-[0.65rem] font-semibold text-slate-50 hover:bg-red-400"
                      >
                        ลบสินค้า
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td
                      className={
                        isLight
                          ? 'px-4 py-3 text-slate-600'
                          : 'px-4 py-3 text-slate-400'
                      }
                      colSpan={4}
                    >
                      ยังไม่มีสินค้าในระบบ
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
