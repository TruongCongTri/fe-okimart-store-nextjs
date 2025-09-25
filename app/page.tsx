import DeliveryBanner from "@/components/layouts/DeliveryBanner";
import SmartListBannerServer from "@/components/layouts/SmartListBannerServer";
import StoreHeaderServer from "@/components/layouts/StoreHeaderServer";
import ProductShelf from "@/components/shelves/ProductShelf";
import ProductShelfFallback from "@/components/shelves/ProductShelf.fallback";
import SmartListBannerSkeleton from "@/components/skeletons/SmartListBannerSkeleton";
import StoreHeaderSkeleton from "@/components/skeletons/StoreHeaderSkeleton";
import { getProducts } from "@/lib/server-data";
import { Suspense } from "react";


export default async function Home() {
  const products = await getProducts();
  const produce = products.filter((p) => p.category === "produce");
  const meat = products.filter((p) => p.category === "meat");
  const essentials = products.filter((p) => p.category === "essentials");

  return (
    <main className="w-full">
      <Suspense fallback={<StoreHeaderSkeleton />}>
        <StoreHeaderServer />
      </Suspense>
      <Suspense fallback={<SmartListBannerSkeleton />}>
        <SmartListBannerServer />
      </Suspense>
      <DeliveryBanner />

      {/* <CategorySection title="Produce" size="sm" maxShow={10} viewMoreHref="/category/produce" count={produce.length}>
        {produce.slice(0, 10).map((p) => <ProductCardServer key={p.id} product={p} />)}
      </CategorySection> */}
      <Suspense fallback={<ProductShelfFallback title="Produce" size="sm" maxShow={10} viewMoreHref="/category/produce" />}>
        <ProductShelf title="Produce" size="sm" maxShow={10} viewMoreHref="/category/produce" products={produce} />
      </Suspense>

      <Suspense fallback={<ProductShelfFallback title="Meat" size="sm" maxShow={10} viewMoreHref="/category/meat" />}>
        <ProductShelf title="Meat" size="sm" maxShow={10} viewMoreHref="/category/meat" products={meat} />
      </Suspense>

      {/* <CategorySection title="Daily Essentials" size="lg" maxShow={10} viewMoreHref="/category/essentials" count={essentials.length}>
        {essentials.slice(0, 10).map((p) => <ProductCardWideServer key={p.id} product={p} />)}
      </CategorySection> */}
      <Suspense fallback={<ProductShelfFallback title="Daily Essentials" size="lg" maxShow={10} viewMoreHref="/category/essentials" />}>
        <ProductShelf title="Daily Essentials" size="lg" maxShow={10} viewMoreHref="/category/essentials" products={essentials} />
      </Suspense>
    </main>
  );
}
