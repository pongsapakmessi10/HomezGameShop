"use client";

import Link from 'next/link';
import { useTheme } from './ThemeLayout';

export default function PriceBox({ product }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div
      className={
        isLight
          ? 'flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3'
          : 'flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 px-4 py-3'
      }
    >
      <div>
        <p
          className={
            isLight
              ? 'text-xs uppercase tracking-wide text-slate-500'
              : 'text-xs uppercase tracking-wide text-slate-400'
          }
        >
          ราคา
        </p>
        <p className="text-2xl font-bold text-accent">{product.price.toFixed(2)} บาท</p>
      </div>
      <Link
        href={`/checkout?productId=${product._id}`}
        className="rounded bg-accent px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
      >
        ซื้อเลย
      </Link>
    </div>
  );
}
