import { useFavourites } from "../context/FavouritesContext";
import type { productCard } from "../types";

function ProductCard({id, title, category, price, description, rating, stock, thumbnail, discountPercentage, brand,}: productCard) {
  
  const { favouriteIds, toggleFavourite } = useFavourites();
  const isFavourite = favouriteIds.includes(id);

  return (
    <section 
            className="w-full bg-white border border-gray-50 rounded-xl shadow-sm overflow-hidden flex flex-col" 
            id="productList"
            aria-labelledby={`product-title-${id}`}>
      
      <div id="productsContainer"  className="grid gap-[17px] p-2 m-1 bg-white rounded-lg overflow-hidden pb-[2px]">     
        
        <div className="w-full h-[48 shrink-0 bg-slate-50 flex items-center justify-center p-3">
          <img src={thumbnail}  alt={title}  className="w-80 h-60 object-contain p-[5px] m-[3px]"/>
        </div>

        <div className="flex flex-col flex-1 p-4">
          <h3 id={`product-title${id}`} className="text-[16px] my-2 mx-[10px] font-semibold">{title}</h3>
          <p className="text-light text-[13px] my-1 mx-[15px]">{description}</p>

          <div className="flex justify-between items-center gap-2 mt-3">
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

          <div className="flex flex-wrap justify-between gap-2 mt-2 text-xs">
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
          <button 
                type="button" 
                className="flex items-center justify-end gap-[5px] px-3 py-[4px] my-2 mx-1 border border-gray-200 rounded-[5px] text-sm cursor-pointer transition duration-200 ease-in-out"  
                onClick={() => toggleFavourite(id)} 
                aria-pressed={isFavourite} 
                aria-label={isFavourite ? `Remove ${title} from favourites` : `Add ${title} to favourites`}>
                <p className="block w-full text-center rounded-lg p-1 text-sm font-medium">{isFavourite ? "Remove Favourite" : "Add Favourite"}</p>
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductCard;
