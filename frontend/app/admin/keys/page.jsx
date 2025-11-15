"use client";

import { useEffect, useState } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import AdminGuard from '../../../components/AdminGuard';
import { addKeys, fetchAvailableKeys, fetchProducts } from '../../../lib/api';
import { useTheme } from '../../../components/ThemeLayout';

export default function AdminKeysPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [keysText, setKeysText] = useState('');
  const [available, setAvailable] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const productsData = await fetchProducts();
        setProducts(productsData);
        if (productsData.length > 0) {
          setSelectedProductId(productsData[0]._id);
        }
      } catch (err) {
        setError(err.message || 'ไม่สามารถโหลดรายการสินค้าได้');
      }
    }
    load();
  }, []);

  useEffect(() => {
    async function loadKeys() {
      if (!selectedProductId) return;
      try {
        const token = localStorage.getItem('adminToken');
        const keys = await fetchAvailableKeys(selectedProductId, token);
        setAvailable(keys);
      } catch (err) {
        setError(err.message || 'ไม่สามารถโหลดคีย์เกมได้');
      }
    }
    loadKeys();
  }, [selectedProductId]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!selectedProductId) return;
    const rawKeys = keysText
      .split(/\r?\n/)
      .map((k) => k.trim())
      .filter(Boolean);
    if (rawKeys.length === 0) {
      setError('กรุณากรอกคีย์อย่างน้อย 1 รายการ');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('adminToken');
      await addKeys({ productId: selectedProductId, keys: rawKeys }, token);
      setKeysText('');
      const fresh = await fetchAvailableKeys(selectedProductId, token);
      setAvailable(fresh);
    } catch (err) {
      setError(err.message || 'ไม่สามารถเพิ่มคีย์เกมได้');
    } finally {
      setLoading(false);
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
              จัดการคีย์เกม
            </h1>
            <p
              className={
                isLight
                  ? 'text-xs text-slate-600'
                  : 'text-xs text-slate-400'
              }
            >
              อัปโหลดคีย์เกมแบบครั้งละหลายรายการ และดูจำนวนคีย์ที่ยังว่างต่อสินค้า
            </p>
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <form
            onSubmit={handleAdd}
            className={
              isLight
                ? 'grid gap-4 rounded-xl border border-slate-200 bg-white p-4 text-xs shadow-sm shadow-slate-200/60 md:grid-cols-[2fr,3fr]'
                : 'grid gap-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-xs md:grid-cols-[2fr,3fr]'
            }
          >
            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span
                  className={
                    isLight
                      ? 'text-xs text-slate-700'
                      : 'text-xs text-slate-300'
                  }
                >
                  สินค้า
                </span>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className={
                    isLight
                      ? 'rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-accent'
                      : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-slate-100 outline-none focus:border-accent'
                  }
                >
                  {products.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
                  {products.length === 0 && <option>ยังไม่มีสินค้า</option>}
                </select>
              </label>
              <button
                type="submit"
                disabled={loading || !selectedProductId}
                className="rounded bg-accent px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
              >
                {loading ? 'กำลังบันทึกคีย์...' : 'เพิ่มคีย์เกม'}
              </button>
            </div>
            <div className="flex flex-col gap-2">
              <label className="flex flex-col gap-1">
                <span
                  className={
                    isLight
                      ? 'text-xs text-slate-700'
                      : 'text-xs text-slate-300'
                  }
                >
                  คีย์เกม (ใส่ 1 บรรทัดต่อ 1 คีย์)
                </span>
                <textarea
                  rows={6}
                  value={keysText}
                  onChange={(e) => setKeysText(e.target.value)}
                  placeholder="ตัวอย่าง: ABC123-XYZ456-KEY789"
                  className={
                    isLight
                      ? 'rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-accent'
                      : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 outline-none focus:border-accent'
                  }
                />
              </label>
              <p
                className={
                  isLight
                    ? 'text-[0.65rem] text-slate-600'
                    : 'text-[0.65rem] text-slate-500'
                }
              >
                คีย์ทั้งหมดจะถูกเก็บไว้ในฐานข้อมูลอย่างปลอดภัย และคีย์ที่ขายแล้วจะถูกทำเครื่องหมายว่าใช้งานแล้วโดยอัตโนมัติ
              </p>
            </div>
          </form>
          <div
            className={
              isLight
                ? 'rounded-xl border border-slate-200 bg-white p-4 text-xs shadow-sm shadow-slate-200/60'
                : 'rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-xs'
            }
          >
            <h2
              className={
                isLight
                  ? 'mb-2 text-sm font-semibold text-slate-900'
                  : 'mb-2 text-sm font-semibold text-slate-100'
              }
            >
              คีย์ที่ยังว่างอยู่
            </h2>
            {available.length === 0 && (
              <p
                className={
                  isLight
                    ? 'text-slate-600'
                    : 'text-slate-400'
                }
              >
                ยังไม่มีคีย์ที่พร้อมใช้งานสำหรับสินค้านี้
              </p>
            )}
            <ul className="mt-1 space-y-1 font-mono text-[0.7rem] text-emerald-300">
              {available.map((k) => (
                <li key={k._id}>{k.key}</li>
              ))}
            </ul>
          </div>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
