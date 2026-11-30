import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return <main className="page-shell"><header className="site-header"><p className="wordmark">Shipyard</p><p className="header-note">Goods for going places</p></header><section className="hero"><p className="eyebrow">The utility collection / 2026</p><h1>Useful things for a life in motion.</h1><p>Thoughtful everyday goods, made to keep close through every crossing.</p></section><section aria-labelledby="catalog-heading"><div className="catalog-heading"><h2 id="catalog-heading">The catalog</h2><p>{products.length} objects</p></div><div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section></main>;
}
