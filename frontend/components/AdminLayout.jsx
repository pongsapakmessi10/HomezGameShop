"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from './ThemeLayout';

export default function AdminLayout({ children }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('adminToken');
      router.push('/admin/login');
    }
  };

  const navItems = [
    { href: '/admin/dashboard', label: 'สรุปภาพรวม' },
    { href: '/admin/products', label: 'สินค้า' },
    { href: '/admin/keys', label: 'คีย์เกม' },
    { href: '/admin/orders', label: 'ออเดอร์' },
  ];

  return (
    <div className="flex w-full gap-6">
      <aside
        className={
          isLight
            ? 'hidden w-52 flex-shrink-0 flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-sm shadow-slate-200/60 md:flex'
            : 'hidden w-52 flex-shrink-0 flex-col gap-2 rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-sm md:flex'
        }
      >
        <p
          className={
            isLight
              ? 'mb-2 text-xs font-semibold uppercase tracking-wide text-slate-600'
              : 'mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400'
          }
        >
          ผู้ดูแลระบบ
        </p>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={
              pathname === item.href
                ? isLight
                  ? 'rounded px-3 py-2 text-xs font-medium bg-slate-100 text-accent'
                  : 'rounded px-3 py-2 text-xs font-medium bg-slate-800 text-accent'
                : isLight
                  ? 'rounded px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100'
                  : 'rounded px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800'
            }
          >
            {item.label}
          </Link>
        ))}
        <button
          onClick={handleLogout}
          className="mt-4 rounded bg-red-500/90 px-3 py-2 text-xs font-semibold text-slate-50 hover:bg-red-400"
        >
          ออกจากระบบ
        </button>
      </aside>
      <section className="flex-1">{children}</section>
    </div>
  );
}
