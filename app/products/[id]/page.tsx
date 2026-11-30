import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() { return products.map((product) => ({ id: product.id })); }

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return (
    <main className="page-shell"><header className="site-header"><Link className="wordmark" href="/">Shipyard</Link><Link className="back-link" href="/">← All goods</Link></header>
      <article className="product-detail"><div className="detail-swatch" data-product={product.id}><span>{product.category}</span></div><div className="detail-copy"><p className="eyebrow">{product.category} / 01</p><h1>{product.name}</h1><p className="detail-price">${product.price}</p><p className="detail-description">{product.description}</p><dl><div><dt>Color</dt><dd>{product.color}</dd></div><div><dt>Material</dt><dd>{product.material}</dd></div></dl><button type="button">Add to dock</button></div></article>
    </main>
  );
}
