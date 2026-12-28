import type {ProductListProps} from "../types";
import ProductCard from "./ProductCard"

function ProductList({products}: ProductListProps) {
  if(products.length == 0)
  {
    return (
      <section aria-label="No products available" className="text-center bg-white rounded-xl border border-slate-200 p-8">
        <h4 className="text-xl font-semibold text-dark">No Product Found !</h4>
        <p className="text-sm text-light mt-2">Try Changing your search or filters.</p>
      </section>
    )
  }
  return (
    <>
      <section className="productList">
        <h2>Products:</h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch list-none p-0">
            {products.map((product)=>(
              <li key={product.id} className="h-full min-w-0">
              <ProductCard
                    id={product.id} title={product.title} category={product.category} 
                    price={product.price} description={product.description} 
                    discountPercentage={product.discountPercentage} rating={product.rating} 
                    stock={product.stock} thumbnail={product.thumbnail} brand={product.brand}/>
              </li>
            ))}
        </ul>

      </section>
    </>
  )
}

export default ProductList