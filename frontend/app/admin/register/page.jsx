"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminRegister } from '../../../lib/api';

export default function AdminRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const getPasswordStrength = (value) => {
    if (!value) return { level: 'weak', score: 0 };

    let score = 0;
    if (value.length >= 8) score += 1;
    if (/[A-Z]/.test(value)) score += 1;
    if (/[a-z]/.test(value)) score += 1;
    if (/[0-9]/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;

    if (score <= 2) return { level: 'weak', score };
    if (score === 3 || score === 4) return { level: 'medium', score };
    return { level: 'strong', score };
  };

  const strength = getPasswordStrength(form.password);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (strength.level === 'weak') {
      alert('รหัสผ่านยังอ่อนเกินไป กรุณาใช้รหัสผ่านที่ยาวอย่างน้อย 8 ตัวอักษรและมีทั้งตัวอักษร ตัวเลข และสัญลักษณ์');
      setError('รหัสผ่านยังอ่อนเกินไป กรุณาตั้งรหัสผ่านที่ปลอดภัยมากขึ้น');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('รหัสผ่านทั้งสองช่องไม่ตรงกัน');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await adminRegister({ username: form.username, password: form.password });
      router.push('/admin/login');
    } catch (err) {
      setError(err.message || 'สมัครบัญชีผู้ดูแลไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-slate-900/40"
      >
        <h1 className="text-lg font-semibold text-slate-50">สมัครผู้ดูแลระบบ</h1>
        <p className="text-xs text-slate-400">สร้างบัญชีผู้ดูแลเพื่อจัดการสินค้า คีย์เกม และออเดอร์ทั้งหมด</p>
        {error && <p className="text-xs text-red-400">{error}</p>}
        <div className="flex flex-col gap-1 text-sm">
          <label className="text-xs text-slate-300" htmlFor="username">
            ชื่อผู้ใช้
          </label>
          <input
            id="username"
            name="username"
            required
            value={form.username}
            onChange={handleChange}
            className="rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs outline-none focus:border-accent"
          />
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <label className="text-xs text-slate-300" htmlFor="password">
            รหัสผ่าน
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            value={form.password}
            onChange={handleChange}
            className="rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs outline-none focus:border-accent"
          />
          {form.password && (
            <div className="mt-1 flex flex-col gap-1">
              <div className="h-1.5 w-full overflow-hidden rounded bg-slate-800">
                <div
                  className={
                    'h-full transition-all ' +
                    (strength.level === 'weak'
                      ? 'w-1/3 bg-red-500'
                      : strength.level === 'medium'
                      ? 'w-2/3 bg-yellow-400'
                      : 'w-full bg-emerald-400')
                  }
                />
              </div>
              <p className="text-[0.7rem] text-slate-400">
                ความแข็งแรงรหัสผ่าน:{' '}
                <span
                  className={
                    strength.level === 'weak'
                      ? 'text-red-400'
                      : strength.level === 'medium'
                      ? 'text-yellow-300'
                      : 'text-emerald-400'
                  }
                >
                  {strength.level === 'weak' && 'อ่อน'}
                  {strength.level === 'medium' && 'ปานกลาง'}
                  {strength.level === 'strong' && 'แข็งแรง'}
                </span>
              </p>
              <p className="text-[0.65rem] text-slate-500">
                แนะนำให้ใช้รหัสผ่านอย่างน้อย 8 ตัวอักษร และมีทั้งตัวอักษรตัวใหญ่ ตัวเล็ก ตัวเลข และสัญลักษณ์
              </p>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <label className="text-xs text-slate-300" htmlFor="confirmPassword">
            ยืนยันรหัสผ่าน
          </label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            required
            value={form.confirmPassword}
            onChange={handleChange}
            className="rounded border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs outline-none focus:border-accent"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded bg-accent px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {loading ? 'กำลังสร้างบัญชี...' : 'สร้างบัญชีผู้ดูแล'}
        </button>
        <p className="mt-1 text-[0.7rem] text-slate-400">
          มีบัญชีอยู่แล้ว?{' '}
          <a href="/admin/login" className="font-semibold text-accent hover:text-emerald-300">
            เข้าสู่ระบบ
          </a>
        </p>
      </form>
    </div>
  );
}
