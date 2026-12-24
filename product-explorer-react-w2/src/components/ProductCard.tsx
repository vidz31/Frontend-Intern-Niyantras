import type { productCard } from "../types"

function ProductCard({title, category, price}:productCard) {
  return (
    <>
      <>

      <section className="productsList" id="productList">
            <h2>Products</h2>
            <div id="productsContainer" className="products-container"> 
                <h3>{title}</h3>
                <p className="category">{category}</p>
                <p className="price">{price.toLocaleString("en-IN", {style:"currency", currency: "INR"})}</p>
            </div>
      </section>

    </>
    </>
  )
}

export default ProductCard