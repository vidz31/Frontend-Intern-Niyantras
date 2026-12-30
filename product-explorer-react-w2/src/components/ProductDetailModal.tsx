import { useNavigate, useParams } from "react-router-dom";
import type { productDetailModalProps } from "../types";
import { useEffect } from "react";
import { useProductContext } from "../hooks/useProductContext";

export default function ProductDetailModal({
  products,
  loading,
}: productDetailModalProps) {
  const { productTitle } = useParams<{ productTitle: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const { favouriteIds, toggleFavourite, addRecentlyViewed } =
    useProductContext();

  const product = products.find((item) => item.title === String(productTitle));

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product?.id, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white p-6 rounded-xl">
          <h2 className="text-xl font-bold">
            {" "}
            {loading ? "Loading product..." : "Product not found"}{" "}
          </h2>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-4 underline"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const isFavourite = favouriteIds.includes(product.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={() => navigate("/")}
    >
      <section
        aria-modal="true"
        aria-labelledby="Product Modal title"
        className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-5 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="close product detail"
          className="absolute top-4 right-4 rounded-full text-white border border-slate-200 px-3 py-1.5 cursor-pointer"
        >
          &#x2716;
        </button>

        {/* Product details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* image */}
          <div className="bg-slate-50 rounded-xl p-2 flex items-center justify-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-64 object-contain"
            />
          </div>

          {/* product info */}
          <div className="flex flex-col gap-3">
            <span className="w-fit bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-sm">
              {product.category}
            </span>
            <h2
              id="product-modal-title"
              className="text-2xl font-bold text-dark"
            >
              {product.title}
            </h2>
            <p className="text-sm text-slate-600 loading-relaxed">
              {product.description}
            </p>
            <p className="text-2xl font-bold text-green-600">
              {product.price.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </p>
            <p className="text-sm text-red-500 font-semibold">
              {product.discountPercentage}% Off
            </p>
            <div className="border-t border-slate-200 pt-3 space-y-2 text-sm">
              <p className="text-dark">
                <strong>Brand: </strong>
                {product.brand}
              </p>
              <p className="text-dark">
                <strong>Rating: </strong>
                {product.rating}
              </p>
              <p className="text-dark">
                <strong>Available Stock: </strong>
                {product.stock}
              </p>
            </div>

            {/* favourites button */}

            <button
              type="button"
              onClick={() => toggleFavourite(product.id)}
              className="w-full mt-3 bg-slate-900 text-white rounded-lg py-3 font-medium"
            >
              {isFavourite ? "Remove from favourites" : "Add to favourites"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
