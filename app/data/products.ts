export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  color: string;
  material: string;
};

export const products: Product[] = [
  { id: "harbor-tote", name: "Harbor Tote", price: 68, category: "Carry", description: "A structured everyday tote with room for the long way home.", color: "Tide blue", material: "Waxed canvas" },
  { id: "dockside-cap", name: "Dockside Cap", price: 32, category: "Wear", description: "A soft six-panel cap made for bright decks and slow afternoons.", color: "Salt white", material: "Organic cotton" },
  { id: "signal-blanket", name: "Signal Blanket", price: 94, category: "Home", description: "A generous woven blanket with a warm, durable hand.", color: "Rust & cream", material: "Recycled wool blend" },
  { id: "navigation-notebook", name: "Navigation Notebook", price: 18, category: "Desk", description: "Dot-grid pages, lay-flat binding, and a cover built to travel.", color: "Deep navy", material: "FSC paper" },
  { id: "coastal-mug", name: "Coastal Mug", price: 28, category: "Home", description: "A stackable stoneware mug for the first pour of the day.", color: "Seafoam", material: "Glazed stoneware" },
  { id: "crossing-jacket", name: "Crossing Jacket", price: 148, category: "Wear", description: "A light, weather-ready layer for changing forecasts.", color: "Kelp green", material: "Recycled nylon" },
  { id: "chart-print", name: "Chart Print", price: 42, category: "Home", description: "An archival coastal study to make any wall feel like a window.", color: "Ink blue", material: "Giclée paper" },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
