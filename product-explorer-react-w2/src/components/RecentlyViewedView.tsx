import type { RecentlyViewedProps } from "../types";
import ProductList from "./ProductList";

function RecentlyViewed({ products, onUndo }: RecentlyViewedProps) {
  return (
    <section className="mt-8 block w-full space-y-6">
      {/* Heading and Undo Button */}
      <div className="relative flex items-center justify-center w-full mb-5">
        <div className="text-center">
          <h2 className="text-xl font-bold text-dark mt-1">Recently viewed</h2>

          <p className="text-sm text-light">
            Products whose details you have opened recently.
          </p>
        </div>

        <button
          type="button"
          onClick={onUndo}
          disabled={products.length === 0}
          className="absolute right-0 px-4 py-2 rounded-lg border bg-white border-slate-300 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          Undo Last Viewed
        </button>
      </div>

      {/* Recently Viewed Products */}
      {products.length === 0 ? (
        <div className="text-center bg-white rounded-xl border w-full border-slate-200 p-8">
          <h3 className="text-lg font-semibold">No recently viewed</h3>
        </div>
      ) : (
        <ProductList products={products} />
      )}
    </section>
  );
}

export default RecentlyViewed;
