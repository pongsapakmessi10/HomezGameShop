"use client";

import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useTheme } from '../../components/ThemeLayout';

export default function SuccessPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const searchParams = useSearchParams();
  const product = searchParams.get('product');
  const price = searchParams.get('price');
  const email = searchParams.get('email');

  if (!product) {
    return <p className="text-sm text-slate-400">การชำระเงินสำเร็จ กรุณาตรวจสอบอีเมลของคุณเพื่อดูคีย์เกม</p>;
  }

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6">
      <div
        className={
          isLight
            ? 'flex max-w-xl flex-col items-center gap-4 rounded-xl border border-emerald-500/40 bg-white p-8 text-center shadow-xl shadow-emerald-500/20'
            : 'flex max-w-xl flex-col items-center gap-4 rounded-xl border border-emerald-500/40 bg-slate-900/80 p-8 text-center shadow-xl shadow-emerald-500/20'
        }
      >
        <div className="relative h-14 w-14 overflow-hidden rounded-full border border-emerald-400/70 bg-slate-950">
          <Image
            src="https://storage.googleapis.com/fastwork-static/7add0349-f625-42d5-8325-b3bea5eb88a6.jpg"
            alt="HoMez Game Shop logo"
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <h1 className="text-2xl font-semibold text-emerald-400">ชำระเงินสำเร็จ</h1>
        <p
          className={
            isLight
              ? 'text-xs text-slate-700'
              : 'text-xs text-slate-300'
          }
        >
          ระบบได้ส่งคีย์เกมสำหรับ <span className={isLight ? 'text-xs text-slate-700' :'text-xs text-slate-300'}>{product}</span> ไปยังอีเมลของคุณแล้ว
        </p>
        {price && (
          <p
            className={
              isLight
                ? 'text-xs text-slate-600'
                : 'text-xs text-slate-400'
            }
          >
            ยอดชำระทั้งหมด: {Number(price).toFixed(2)} บาท
          </p>
        )}
        {email && (
          <p
            className={
              isLight
                ? 'text-[0.7rem] text-slate-600'
                : 'text-[0.7rem] text-slate-400'
            }
          >
            กรุณาตรวจสอบกล่องจดหมาย (รวมถึงโฟลเดอร์สแปม) ที่อีเมล <span className={isLight ? 'font-bold text-slate-600' : 'font-bold text-slate-300'}>{email}</span>
          </p>
        )}
      </div>
    </div>
  );
}
