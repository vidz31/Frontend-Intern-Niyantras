import { Link } from "react-router-dom";
import type { productCard } from "../types";
import { useProductContext } from "../hooks/useProductContext";

function ProductCard({
  id,
  title,
  category,
  price,
  description,
  thumbnail,
}: productCard) {
  const { favouriteIds, toggleFavourite } = useProductContext();
  const isFavourite = favouriteIds.includes(id);

  return (
    <section
      className="w-full bg-white border border-gray-50 rounded-xl shadow-sm overflow-hidden flex flex-col"
      id="productList"
      aria-labelledby={`product-title-${id}`}
    >
      <div
        id="productsContainer"
        className="grid gap-4.25 p-2 m-1 bg-white rounded-lg overflow-hidden pb-0.5"
      >
        <div className="w-full h-[48 shrink-0 bg-slate-50 flex items-center justify-center p-3">
          <img
            src={thumbnail}
            alt={title}
            className="w-80 h-60 object-contain p-1.25 m-0.75"
          />
        </div>

        <div className="flex flex-col flex-1 p-4">
          <h3
            id={`product-title${id}`}
            className="text-[16px] my-1.5 font-semibold"
          >
            {title}
          </h3>
          <p className="text-light text-[13px] my-1 mx-3.75">{description}</p>

          <div className="flex justify-between items-center gap-2 mt-3">
            <p className="w-fit bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded text-xs my-1.25 mx-2.5">
              {category}
            </p>
            <p className="text-[19px] font-bold text-[green] my-1 mx-2.5">
              {price.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </p>
          </div>

          <Link
            to={`products/${title}`}
            className="block w-full text-center px-3 py-2 my-1 border border-slate-200 text-slate-900 rounded-[5px] text-sm font-medium hover:text-white hover:bg-slate-950"
            aria-label={`View Details for ${title}`}
          >
            View Details
          </Link>

          <button
            type="button"
            className={`flex items-center justify-end gap-1.25 px-3 py-1 my-2 mx-1 border border-gray-200 rounded-[5px] text-sm cursor-pointer transition duration-200 ease-in-out ${
              isFavourite ? "bg-black text-white" : ""
            }`}
            onClick={() => toggleFavourite(id)}
            aria-pressed={isFavourite}
            aria-label={
              isFavourite
                ? `Remove ${title} from favourites`
                : `Add ${title} to favourites`
            }
          >
            <p className="block w-full text-center rounded-lg p-1 text-sm font-medium">
              {isFavourite ? "Remove Favourite" : "Add Favourite"}
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductCard;
