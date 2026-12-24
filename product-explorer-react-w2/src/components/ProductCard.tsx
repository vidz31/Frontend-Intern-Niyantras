import { useFavourites } from "../context/FavouritesContext"
import type { productCard } from "../types"

function ProductCard({id, title, category, price, description, rating, stock, thumbnail, discountPercentage, brand}:productCard) {

  const {favouriteIds, toggleFavourite} = useFavourites();
  const isFavourite  = favouriteIds.includes(id);

  return (
    <>
      <>

      <section className="productsList" id="productList">
            <div id="productsContainer" className="products-container"> 
                <div className="productImage">
                    <img src={thumbnail} alt={title} />
                    <button type="button" className="favourite-btn" onClick={()=>toggleFavourite(id)} aria-pressed={isFavourite} 
                    aria-label={isFavourite 
                      ? `Remove ${title} from favourites` 
                      : `Add ${title} to favourites`}> {isFavourite ? "Remove Favourite" : "Add Favourite"} </button>
                </div>
                <h3>{title}</h3>
                <p className="description">{description}</p>
                <div className="info">
                  <p className="category">{category}</p>
                  <p className="brand">{brand}</p>
                </div>
                <p className="price">{price.toLocaleString("en-IN", {style:"currency", currency: "INR"})}</p>
                <div className="content">
                  <p className="discount">{discountPercentage}% OFF</p>
                  <p className="rating"> Rating: {rating}</p>
                  <p className="stock">In Stock: {stock}</p>
                </div>
            </div>
      </section>

    </>
    </>
  )
}

export default ProductCard