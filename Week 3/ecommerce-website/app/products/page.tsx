import ProductGrid from "../components/products/ProductGrid";
import { getProducts } from "../lib/products";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>

        <p className="mt-2 text-sm text-gray-500">
          Browse our collection and find your favourite products.
        </p>
      </div>

      <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
        <h2 className="font-semibold text-gray-800">All Products</h2>

        <span className="text-sm text-gray-500">
          {products.length} products
        </span>
      </div>

      <ProductGrid products={products} />
    </main>
  );
}
