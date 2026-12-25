import type {ProductListProps} from "../types";
import ProductCard from "./ProductCard"

function ProductList({products}: ProductListProps) {
  if(products.length == 0)
  {
    return (
      <section className="empty-message">
        <h4>No Product Found !</h4>
      </section>
    )
  }
  return (
    <>
      <section className="productList">
        <h2>Products:</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
            {products.map((product)=>(
              <ProductCard key={product.id} 
                    id={product.id} title={product.title} category={product.category} 
                    price={product.price} description={product.description} 
                    discountPercentage={product.discountPercentage} rating={product.rating} 
                    stock={product.stock} thumbnail={product.thumbnail} brand={product.brand}/>
            ))}
        </div>

      </section>
    </>
  )
}

export default ProductList