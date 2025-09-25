import Link from "next/link";
import type { Product } from "@/lib/types";
import AddToCartButton from "@/components/buttons/AddToCartButton"; // client
import HoverImageStrip from "@/components/images/HoverImageStrip"; // client

export default function ProductCard({ product }: { product: Product }) {
  const gallery = product.gallery?.length ? product.gallery : (product.image ? [product.image] : []);

  return (
    <div className="rounded-2xl border border-neutral-200 transition-colors hover:border-emerald-400 hover:bg-neutral-50">
      {/* IMAGE STRIP (full card width) */}
      <div className="h-28 w-full overflow-hidden rounded-t-2xl bg-neutral-100">
        {gallery.length > 0 ? (
          <HoverImageStrip images={gallery} alt={product.name} />
        ) : (
          <div className="grid h-full w-full place-items-center text-4xl">{product.emoji ?? ""}</div>
        )}
      </div>
      {/* name + price + add button */}
      <div className="p-2 flex items-end justify-between gap-2">
        <div className="min-w-0 flex-1">
          <Link
            href={`/product/${product.id}`}
            className="block min-h-[2.5rem] rounded-sm text-sm leading-snug text-neutral-700 transition-colors hover:text-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
            title={product.name}
          >
            {product.name}
          </Link>
          <div className="text-sm font-semibold text-red-600">${product.price.toFixed(2)}</div>
        </div>
        
        <AddToCartButton productName={product.name} />
      </div>
    </div>
  );
}
