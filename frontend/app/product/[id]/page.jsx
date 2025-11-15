import Image from 'next/image';
import { fetchProduct } from '../../../lib/api';
import PriceBox from '../../../components/PriceBox';

export const dynamic = 'force-dynamic';

export default async function ProductDetailPage({ params }) {
  const product = await fetchProduct(params.id);

  if (!product) {
    return <p className="text-sm text-red-400">ไม่พบสินค้า</p>;
  }

  return (
    <div className="grid w-full gap-8 md:grid-cols-[2fr,3fr]">
      <div className="relative h-64 w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">{product.name}</h1>
          <p className="mt-2 text-sm text-slate-300">{product.description}</p>
        </div>
        <PriceBox product={product} />
        <p className="text-xs text-slate-400">
          หลังจากชำระเงินเรียบร้อย คุณจะได้รับคีย์เกมเฉพาะของคุณทันทีในหน้าถัดไป
        </p>
      </div>
    </div>
  );
}
