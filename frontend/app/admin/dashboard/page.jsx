"use client";

import { useEffect, useState } from 'react';
import AdminLayout from '../../../components/AdminLayout';
import AdminGuard from '../../../components/AdminGuard';
import { fetchOrders, fetchProducts } from '../../../lib/api';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTheme } from '../../../components/ThemeLayout';

export default function AdminDashboardPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });
  const [error, setError] = useState('');
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem('adminToken');
        const [products, orders] = await Promise.all([
          fetchProducts(),
          fetchOrders(token),
        ]);
        const revenue = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
        setStats({ products: products.length, orders: orders.length, revenue });

        const byDate = orders.reduce((acc, o) => {
          if (!o.createdAt) return acc;
          const d = new Date(o.createdAt);
          const key = d.toLocaleDateString('th-TH');
          if (!acc[key]) acc[key] = 0;
          acc[key] += o.totalPrice || 0;
          return acc;
        }, {});

        const data = Object.entries(byDate)
          .map(([date, total]) => ({ date, total }))
          .sort((a, b) => new Date(a.date) - new Date(b.date));
        setChartData(data);
      } catch (err) {
        setError(err.message || 'ไม่สามารถโหลดข้อมูลสถิติได้');
      }
    }
    load();
  }, []);

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="flex flex-col gap-4">
          <h1
            className={
              isLight
                ? 'text-xl font-semibold text-slate-900'
                : 'text-xl font-semibold text-slate-50'
            }
          >
            สรุปภาพรวม
          </h1>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <div className="grid gap-4 sm:grid-cols-3">
            <div
              className={
                isLight
                  ? 'rounded-lg border border-slate-200 bg-white p-4 text-sm shadow-sm shadow-slate-200/60'
                  : 'rounded-lg border border-slate-800 bg-slate-900/80 p-4 text-sm'
              }
            >
              <p
                className={
                  isLight
                    ? 'text-xs text-slate-600'
                    : 'text-xs text-slate-400'
                }
              >
                จำนวนสินค้า
              </p>
              <p
                className={
                  isLight
                    ? 'mt-1 text-2xl font-bold text-slate-900'
                    : 'mt-1 text-2xl font-bold text-slate-50'
                }
              >
                {stats.products}
              </p>
            </div>
            <div
              className={
                isLight
                  ? 'rounded-lg border border-slate-200 bg-white p-4 text-sm shadow-sm shadow-slate-200/60'
                  : 'rounded-lg border border-slate-800 bg-slate-900/80 p-4 text-sm'
              }
            >
              <p
                className={
                  isLight
                    ? 'text-xs text-slate-600'
                    : 'text-xs text-slate-400'
                }
              >
                จำนวนออเดอร์
              </p>
              <p
                className={
                  isLight
                    ? 'mt-1 text-2xl font-bold text-slate-900'
                    : 'mt-1 text-2xl font-bold text-slate-50'
                }
              >
                {stats.orders}
              </p>
            </div>
            <div
              className={
                isLight
                  ? 'rounded-lg border border-slate-200 bg-white p-4 text-sm shadow-sm shadow-slate-200/60'
                  : 'rounded-lg border border-slate-800 bg-slate-900/80 p-4 text-sm'
              }
            >
              <p
                className={
                  isLight
                    ? 'text-xs text-slate-600'
                    : 'text-xs text-slate-400'
                }
              >
                รายได้รวม
              </p>
              <p className="mt-1 text-2xl font-bold text-emerald-400">
                {stats.revenue.toFixed(2)} บาท
              </p>
            </div>
          </div>
          <div
            className={
              isLight
                ? 'mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/60'
                : 'mt-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4'
            }
          >
            <div className="mb-2 flex items-center justify-between">
              <p
                className={
                  isLight
                    ? 'text-sm font-semibold text-slate-900'
                    : 'text-sm font-semibold text-slate-100'
                }
              >
                กราฟรายได้ตามวัน
              </p>
              <p
                className={
                  isLight
                    ? 'text-[0.7rem] text-slate-600'
                    : 'text-[0.7rem] text-slate-500'
                }
              >
                รวมเฉพาะออเดอร์ที่มีวันที่ในระบบ
              </p>
            </div>
            {chartData.length === 0 ? (
              <p
                className={
                  isLight
                    ? 'text-xs text-slate-600'
                    : 'text-xs text-slate-400'
                }
              >
                ยังไม่มีข้อมูลสำหรับแสดงกราฟรายได้
              </p>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={isLight ? '#e5e7eb' : '#1f2937'}
                    />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: isLight ? '#6b7280' : '#9ca3af' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: isLight ? '#6b7280' : '#9ca3af' }}
                      tickLine={false}
                      width={60}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isLight ? '#ffffff' : '#020617',
                        borderColor: isLight ? '#e5e7eb' : '#1f2937',
                      }}
                      labelStyle={{
                        color: isLight ? '#111827' : '#e5e7eb',
                        fontSize: 12,
                      }}
                      formatter={(value) => [`${Number(value).toFixed(2)} บาท`, 'รายได้']}        
                      labelFormatter={(label) => `วันที่: ${label}`}
                    />
                    <Area
                      type="monotone"
                      dataKey="total"
                      stroke="#22c55e"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#revenueGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </AdminLayout>
    </AdminGuard>
  );
}
