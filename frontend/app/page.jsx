import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../lib/api';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const products = await fetchProducts();

  return (
    <div className="flex w-full flex-col gap-6">
      <section className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-50">คีย์เกมแนะนำ</h1>
        <p className="text-sm text-slate-400">ชำระเงินแล้วรับคีย์เกมได้ทันที</p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {products.length === 0 && (
          <p className="text-sm text-slate-400">ยังไม่มีสินค้าในตอนนี้ โปรดกลับมาใหม่อีกครั้ง</p>
        )}
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </section>
    </div>
  );
}
