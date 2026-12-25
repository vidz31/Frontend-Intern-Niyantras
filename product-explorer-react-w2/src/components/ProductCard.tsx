import { useFavourites } from "../context/FavouritesContext";
import type { productCard } from "../types";

function ProductCard({id, title, category, price, description, rating, stock, thumbnail, discountPercentage, brand,}: productCard) {
  const { favouriteIds, toggleFavourite } = useFavourites();
  const isFavourite = favouriteIds.includes(id);

  return (
    <section className="bg-white border border-gray-300 rounded-xl overflow-hidden shadow-sm m-1" id="productList">
      <div id="productsContainer"  className="grid gap-[17px] p-2 m-1 bg-white rounded-lg overflow-hidden pb-[2px]">     
        
        <div className="w-full h-[200px] bg-slate-50 mb-[17px] relative">
          <img src={thumbnail}  alt={title}  className="w-full h-full object-contain p-[5px] m-[3px]"/>
          <button type="button" className="flex items-center justify-end gap-[5px] px-4 py-[5px] border border-gray-200 rounded-[5px] text-sm cursor-pointer transition duration-200 ease-in-out"  onClick={() => toggleFavourite(id)} aria-pressed={isFavourite} aria-label={isFavourite ? `Remove ${title} from favourites` : `Add ${title} to favourites`}>
            {isFavourite ? "Remove Favourite" : "Add Favourite"}
          </button>
        </div>

        <h3 className="text-[16px] my-2 mx-[10px] font-semibold">{title}</h3>
        <p className="text-[#666] text-[13px] my-1 mx-[15px]">{description}</p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(30px,2fr))] border-none">
          <p className="w-fit bg-indigo-50 text-indigo-600 px-2 py-[2px] rounded text-xs my-[6px] mx-[10px]">
            {category}
          </p>
          <p className="text-[13px] text-[#555] my-1 mx-[10px]">{brand}</p>
        </div>

        <p className="text-[19px] font-bold text-[green] my-1 mx-[10px]">
          {price.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
          })}
        </p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(10px,3fr))] border-none">
          <p className="w-fit text-[red] px-2 py-1 text-xs rounded my-[2px] mx-[6px]">
            {discountPercentage}% OFF
          </p>
          <p className="text-amber-600 text-sm my-[2px] mx-[6px]">
            Rating: {rating}
          </p>
          <p className="text-[green] text-[13px] my-[2px] mx-[6px]">
            In Stock: {stock}
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProductCard;
