"use client";

import { useEffect, useState } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import AdminGuard from '../../../components/AdminGuard';
import { fetchOrders } from '../../../lib/api';
import { useTheme } from '../../../components/ThemeLayout';

export default function AdminOrdersPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem('adminToken');
        const data = await fetchOrders(token);
        setOrders(data);
      } catch (err) {
        setError(err.message || 'ไม่สามารถโหลดรายการออเดอร์ได้');
      }
    }
    load();
  }, []);

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h1
              className={
                isLight
                  ? 'text-xl font-semibold text-slate-900'
                  : 'text-xl font-semibold text-slate-50'
              }
            >
              รายการออเดอร์
            </h1>
            <p
              className={
                isLight
                  ? 'text-xs text-slate-600'
                  : 'text-xs text-slate-400'
              }
            >
              ดูประวัติออเดอร์ทั้งหมดและคีย์เกมที่ถูกส่งให้ลูกค้าแล้ว
            </p>
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <div
            className={
              isLight
                ? 'overflow-x-auto rounded-xl border border-slate-200 bg-white text-xs shadow-sm shadow-slate-200/60'
                : 'overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/80 text-xs'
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
                    วันที่
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    สินค้า
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    ชื่อลูกค้า
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    อีเมล
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    เบอร์โทร
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-left text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    คีย์เกม
                  </th>
                  <th
                    className={
                      isLight
                        ? 'px-4 py-2 text-right text-[0.7rem] font-medium text-slate-700'
                        : 'px-4 py-2 text-right text-[0.7rem] font-medium text-slate-400'
                    }
                  >
                    ยอดชำระ
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {orders.map((o) => (
                  <tr
                    key={o._id}
                    className={
                      isLight
                        ? 'hover:bg-slate-100'
                        : 'hover:bg-slate-800/40'
                    }
                  >
                    <td className={isLight ? 'px-4 py-2 text-[0.65rem] text-slate-500' : 'px-4 py-2 text-[0.65rem] text-slate-400'}>
                      {o.createdAt ? new Date(o.createdAt).toLocaleString() : '-'}
                    </td>
                    <td className={isLight ? 'px-4 py-2 text-slate-900' : 'px-4 py-2 text-slate-100'}>{o.productId?.name || '-'}</td>
                    <td className={isLight ? 'px-4 py-2 text-slate-900' : 'px-4 py-2 text-slate-100'}>{o.customerName}</td>
                    <td className={isLight ? 'px-4 py-2 text-slate-700' : 'px-4 py-2 text-slate-300'}>{o.customerEmail}</td>
                    <td className={isLight ? 'px-4 py-2 text-slate-700' : 'px-4 py-2 text-slate-300'}>{o.customerPhone}</td>
                    <td className="px-4 py-2 font-mono text-[0.65rem] text-emerald-300 break-all">{o.soldKey}</td>
                    <td className="px-4 py-2 text-right text-emerald-400">{o.totalPrice?.toFixed(2)} บาท</td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td
                      className={
                        isLight
                          ? 'px-4 py-3 text-slate-600'
                          : 'px-4 py-3 text-slate-400'
                      }
                      colSpan={7}
                    >
                      ยังไม่มีออเดอร์ในระบบ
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
