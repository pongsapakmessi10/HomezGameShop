"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { buyProduct, fetchProducts } from '../../lib/api';
import { useTheme } from '../../components/ThemeLayout';

export default function CheckoutPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const products = await fetchProducts();
        const p = products.find((x) => x._id === productId);
        setProduct(p || null);
        if (!p) setError('ไม่พบสินค้า');
      } catch (err) {
        setError(err.message || 'ไม่สามารถโหลดข้อมูลสินค้าได้');
      } finally {
        setLoading(false);
      }
    }
    if (productId) {
      load();
    } else {
      setError('ไม่พบข้อมูลสินค้าในคำขอ');
      setLoading(false);
    }
  }, [productId]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await buyProduct({
        productId,
        customerName: form.name,
        customerPhone: form.phone,
        customerEmail: form.email,
      });
      router.push(
        `/success?product=${encodeURIComponent(res.productName)}&price=${res.totalPrice}&email=${encodeURIComponent(
          res.email || form.email
        )}`
      );
    } catch (err) {
      setError(err.message || 'ดำเนินการชำระเงินไม่สำเร็จ');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-sm text-slate-400">กำลังโหลดหน้าชำระเงิน...</p>;

  if (!product) {
    return <p className="text-sm text-red-400">{error || 'ไม่พบสินค้า'}</p>;
  }

  return (
    <div className="grid w-full gap-8 md:grid-cols-[3fr,2fr]">
      <form
        onSubmit={handleSubmit}
        className={
          isLight
            ? 'flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm shadow-slate-200/60'
            : 'flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-slate-900/40'
        }
      >
        <h1
          className={
            isLight
              ? 'text-xl font-semibold text-slate-900'
              : 'text-xl font-semibold text-slate-50'
          }
        >
          ชำระเงิน
        </h1>
        <p
          className={
            isLight
              ? 'text-xs text-slate-600'
              : 'text-xs text-slate-400'
          }
        >
          กรอกข้อมูลของคุณเพื่อรับคีย์เกมผ่านอีเมลหลังชำระเงิน
        </p>
        {error && <p className="text-xs text-red-400">{error}</p>}
        <div className="flex flex-col gap-1 text-sm">
          <label
            className={
              isLight ? 'text-xs text-slate-700' : 'text-xs text-slate-300'
            }
            htmlFor="name"
          >
            ชื่อ
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={
              isLight
                ? 'rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-accent'
                : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 outline-none focus:border-accent'
            }
          />
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <label
            className={
              isLight ? 'text-xs text-slate-700' : 'text-xs text-slate-300'
            }
            htmlFor="phone"
          >
            เบอร์โทร
          </label>
          <input
            id="phone"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            className={
              isLight
                ? 'rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-accent'
                : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 outline-none focus:border-accent'
            }
          />
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <label
            className={
              isLight ? 'text-xs text-slate-700' : 'text-xs text-slate-300'
            }
            htmlFor="email"
          >
            อีเมล
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className={
              isLight
                ? 'rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-accent'
                : 'rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-slate-100 outline-none focus:border-accent'
            }
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded bg-accent px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {submitting ? 'กำลังดำเนินการ...' : 'ชำระเงินและรับคีย์เกม'}
        </button>
      </form>
      <aside
        className={
          isLight
            ? 'flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 text-sm shadow-sm shadow-slate-200/60'
            : 'flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/80 p-6 text-sm'
        }
      >
        <h2
          className={
            isLight
              ? 'text-sm font-semibold text-slate-900'
              : 'text-sm font-semibold text-slate-100'
          }
        >
          สรุปคำสั่งซื้อ
        </h2>
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span>{product.name}</span>
          <span className="font-semibold text-accent">{product.price.toFixed(2)} บาท</span>
        </div>
        <p
          className={
            isLight
              ? 'mt-2 text-xs text-slate-600'
              : 'mt-2 text-xs text-slate-400'
          }
        >
          หลังจากชำระเงินสำเร็จ ระบบจะส่งคีย์เกมเฉพาะของคุณไปที่อีเมลที่ระบุ กรุณาเก็บรักษาอีเมลนั้นไว้ให้ดีและอย่าเผยแพร่คีย์ให้ผู้อื่นทราบ
        </p>
      </aside>
    </div>
  );
}
