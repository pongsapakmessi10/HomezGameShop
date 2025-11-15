"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from './ThemeLayout';

export default function ProductCard({ product }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div
      className={
        isLight
          ? 'flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60'
          : 'flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80 shadow-lg shadow-slate-900/40'
      }
    >
      <div className="relative h-40 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3
          className={
            isLight
              ? 'text-sm font-semibold text-slate-900 line-clamp-2'
              : 'text-sm font-semibold text-slate-50 line-clamp-2'
          }
        >
          {product.name}
        </h3>
        <p
          className={
            isLight
              ? 'flex-1 text-xs text-slate-500 line-clamp-2'
              : 'flex-1 text-xs text-slate-400 line-clamp-2'
          }
        >
          {product.description}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-accent">{product.price.toFixed(2)} บาท</span>
          <Link
            href={`/product/${product._id}`}
            className="rounded bg-accent px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
          >
            ดูรายละเอียด
          </Link>
        </div>
      </div>
    </div>
  );
}
