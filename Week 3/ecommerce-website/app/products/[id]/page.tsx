import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/app/lib/products";

interface ProductDetailsPageProps {
  params: Promise<{ id: string }>;
}

// Main page
export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-canvas">
          <div className="text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-sage/30 border-t-brand" />
            <p className="text-sm font-medium text-brand">
              Loading product details...
            </p>
          </div>
        </main>
      }
    >
      <ProductDetails params={params} />
    </Suspense>
  );
}

// Async component handles dynamic params and product fetching
async function ProductDetails({ params }: ProductDetailsPageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  const product = await getProductById(productId);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-10">
      <Link
        href="/products"
        className="mb-8 inline-block text-sm text-blue-600 hover:underline"
      >
        Back to Products
      </Link>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-lg bg-gray-50 p-8">
          <img
            src={product.images?.[0] || product.thumbnail}
            alt={product.title}
            className="h-80 w-full object-contain"
          />
        </div>

        <div>
          <span className="text-sm font-medium text-blue-600">
            {product.category}
          </span>

          <h1 className="mt-3 text-3xl font-bold text-gray-900">
            {product.title}
          </h1>

          <p className="mt-4 text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-5 text-sm leading-7 text-gray-600">
            {product.description}
          </p>

          <div className="mt-6 space-y-3 text-sm text-gray-700">
            <p>Rating: {product.rating}</p>
            <p>Brand: {product.brand || "Not specified"}</p>
            <p>Stock: {product.stock}</p>
          </div>

          <Link
            href="/products"
            className="mt-8 inline-block rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}
