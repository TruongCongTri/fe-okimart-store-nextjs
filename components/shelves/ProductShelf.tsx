import CategorySection from "@/components/layouts/CategorySection"; // client component that accepts children
import ProductCard from "@/components/cards/ProductCardServer";         // server
import ProductCardWide from "@/components/cards/ProductCardWideServer"; // server
import type { Product } from "@/lib/types";

type ShelfSize = "sm" | "lg";

export default function ProductShelf({
  title,
  products,
  size = "sm",
  maxShow = 10,
  viewMoreHref,
}: {
  title: string;
  products: Product[];
  size?: ShelfSize;      // "sm" => ProductCard, "lg" => ProductCardWide
  maxShow?: number;
  viewMoreHref?: string;
}) {
  const Card = size === "lg" ? ProductCardWide : ProductCard;
  const visible = products.slice(0, maxShow);

  return (
    <CategorySection
      title={title}
      size={size}
      maxShow={maxShow}
      viewMoreHref={viewMoreHref}
      count={products.length}
    >
      {visible.map((p) => (
        <Card key={p.id} product={p} />
      ))}
    </CategorySection>
  );
}
