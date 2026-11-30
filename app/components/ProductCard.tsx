import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = { product: Product };

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-card__swatch" data-product={product.id}><span>{product.category}</span></div>
      <div className="product-card__content"><div><p className="eyebrow">{product.category}</p><h2>{product.name}</h2></div><p className="price">${product.price}</p></div>
      <p className="product-card__description">{product.description}</p>
      <span className="product-card__cta">View details <span aria-hidden="true">→</span></span>
    </Link>
  );
}
