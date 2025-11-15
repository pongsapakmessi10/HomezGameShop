"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminLogin } from '../../../lib/api';
import { useTheme } from '../../../components/ThemeLayout';

export default function AdminLoginPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await adminLogin(form);
      if (typeof window !== 'undefined') {
        localStorage.setItem('adminToken', res.token);
      }
      router.push('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'เข้าสู่ระบบไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className={
          isLight
            ? 'flex w-full max-w-sm flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60'
            : 'flex w-full max-w-sm flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-slate-900/40'
        }
      >
        <h1
          className={
            isLight
              ? 'text-lg font-semibold text-slate-900'
              : 'text-lg font-semibold text-slate-50'
          }
        >
          เข้าสู่ระบบผู้ดูแล
        </h1>
        {error && <p className="text-xs text-red-400">{error}</p>}
        <div className="flex flex-col gap-1 text-sm">
          <label
            className={
              isLight ? 'text-xs text-slate-700' : 'text-xs text-slate-300'
            }
            htmlFor="username"
          >
            ชื่อผู้ใช้
          </label>
          <input
            id="username"
            name="username"
            required
            value={form.username}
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
            htmlFor="password"
          >
            รหัสผ่าน
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            value={form.password}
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
          disabled={loading}
          className="mt-2 rounded bg-accent px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
        </button>
        <p
          className={
            isLight
              ? 'mt-1 text-[0.7rem] text-slate-600'
              : 'mt-1 text-[0.7rem] text-slate-400'
          }
        >
          ยังไม่มีบัญชีผู้ดูแล?{' '}
          <a href="/admin/register" className="font-semibold text-accent hover:text-emerald-300">
            สมัครผู้ดูแลระบบ
          </a>
        </p>
      </form>
    </div>
  );
}
