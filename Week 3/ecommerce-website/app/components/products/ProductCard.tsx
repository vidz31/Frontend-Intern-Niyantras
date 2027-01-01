import type { ProductCardProps } from "@/app/types/product";
import Link from "next/link";

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        className="relative flex h-52 items-center justify-center bg-gray-50 p-4"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain"
        />

        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 rounded bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium text-blue-600">
          {product.category}
        </span>

        <h3 className="mt-2 min-h-12 text-sm font-semibold text-gray-900">
          <Link href={`/products/${product.id}`}>{product.title}</Link>
        </h3>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>

          <span className="text-sm text-yellow-600">
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.id}`}
          className="mt-4 rounded-md border border-blue-600 py-2 text-center text-sm font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
