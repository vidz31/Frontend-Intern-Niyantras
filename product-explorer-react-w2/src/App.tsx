import Header from './components/Header'
import ProductList from './components/ProductList'
import Stats from './components/Stats'
import { fakeProducts } from './data'
import type { Product, productApiResponse, sortOptions } from './types'
import useLocalStorage from './hooks/useLocalStorage'
import ProductFilters from './components/ProductFilters'
import { useEffect, useState } from 'react'
import { fetchAPI } from './api'

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<sortOptions | ""> ("");

  //Using our custom hook for search
  const [search, setSearch] = useLocalStorage<string>("product-search", "");

  // Using our custom hook for category
  const [category, setCategory] = useLocalStorage<string>("product-category","all");

  //Prop content for the Header the title and description  
  const title:string = "Welcome to the Product Explorer";
  const description: string = "Explore a wide range of products and discover new favorites!";

  //Api url
  const API_URL = 'https://dummyjson.com/products';

  //Used to fetch the api data and the sets the loading and error messages based on the state
  useEffect(()=>{
    const loadProducts = async () => {
      try{
        setLoading(true);
        setError(null);

        const data = await  fetchAPI<productApiResponse>(API_URL);
        setProducts([...fakeProducts,...data.products]);
      }
      catch(err: unknown)
      {
        setProducts(fakeProducts);
        setError(err instanceof Error ? err.message : "something went wrong!");
      }

      finally{
        setLoading(false);
      }
    };

    loadProducts();
  },[]); //Empty indicates that this useEffect hook runs once after the component initially

  //extracting unique categories
  const categories: string[] = [...new Set(products.map((product)=> product.category))];

  //search and category  filtering
  let filteredProducts: Product[] = products.filter((product)=> {
    const matchSearch = product.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchCategory = category === "all" || category === product.category;

    return matchSearch && matchCategory;
  });

  //sort filtered products
  if(sort !== ""){
    filteredProducts = [...filteredProducts].sort( (a,b)=> {
      switch(sort)
      {
        case "price_asc": return a.price - b.price;
        case "price_desc": return b.price - a.price;
        case "title_asc": return a.title.localeCompare(b.title);
        case "title_desc": return b.title.localeCompare(a.title);
        default: return 0;
      }
    });
  }

  //display application

  return (
    <main className='container'>
      <Header title={title} description={description}/>
      {loading && (<p role="status"> Loading products...</p>)}
      {error && (<p role="alert">API Error: {error} </p>)}

      {!loading && (
        <>
          <Stats totalProduct={products.length} shownProduct={filteredProducts.length}/>

          <ProductFilters search={search} category={category} sort={sort} categories={categories} onSearchChange={setSearch} onCategoryChange={setCategory} onSortFilterChange={setSort}/>

          <ProductList products={filteredProducts}/>

        </>
      )}
    </main>
  )
}

export default App
