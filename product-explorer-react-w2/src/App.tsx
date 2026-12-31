import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Stats from "./components/Stats";
import { fakeProducts } from "./data";
import type {
  Product,
  productApiResponse,
  sortOptions,
  ActiveView,
} from "./types";
import useLocalStorage from "./hooks/useLocalStorage";
import ProductFilters from "./components/ProductFilters";
import { useEffect, useState } from "react";
import { fetchAPI } from "./api";
import { Route, Routes } from "react-router-dom";
import ProductDetailModal from "./components/ProductDetailModal";
import RecentlyViewedView from "./components/RecentlyViewedView";
import { useProductContext } from "./hooks/useProductContext";
import Pagination from "./components/Pagination";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [itemsPerPage, setItemsPerPage] = useState<number>(18);

  // Using our custom hook for category
  const [category, setCategory] = useLocalStorage<string>(
    "product-category",
    "all",
  );

  //Using our custom hook for sort
  const [sort, setSort] = useLocalStorage<sortOptions | "">("product-sort", "");

  //Prop content for the Header the title and description
  const title: string = "Welcome to the Product Explorer";
  const description: string =
    "Explore a wide range of products and discover new favorites!";

  //Favourite from Context
  const { favouriteIds, recentlyViewed, undoLastViewed } = useProductContext();

  //Current View
  const [activeView, setActiveView] = useState<ActiveView>("all");

  //useEffect to set the page number
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, sort, activeView, setItemsPerPage]);

  //Api url
  const API_URL = "https://dummyjson.com/products?limit=100";

  //Converting the USD to Rupees
  const USD_TO_INR = 93;

  //Used to fetch the api data and the sets the loading and error messages based on the state
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchAPI<productApiResponse>(API_URL);

        const apiProductData = data.products.map((product) => ({
          ...product,
          price: Number((product.price * USD_TO_INR).toFixed(2)),
        }));

        setProducts([...fakeProducts, ...apiProductData]);
      } catch (err: unknown) {
        setProducts(fakeProducts);
        setError(err instanceof Error ? err.message : "something went wrong!");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []); //Empty array indicates that this useEffect hook runs once after the component initially mounts

  //extracting unique categories
  const categories: string[] = [
    ...new Set(products.map((product) => product.category)),
  ];

  //search and category  filtering
  let filteredProducts: Product[] = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchCategory = category === "all" || category === product.category;

    return matchSearch && matchCategory;
  });

  //sort filtered products
  if (sort !== "") {
    filteredProducts = [...filteredProducts].sort((a, b) => {
      switch (sort) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "title_asc":
          return a.title.localeCompare(b.title);
        case "title_desc":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
  }

  //Get the recently viewed products
  const recentlyViewedProducts = recentlyViewed
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => product !== undefined);

  const filteredRecentlyViewed = recentlyViewedProducts.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchCategory = category === "all" || category === product.category;

    return matchSearch && matchCategory;
  });

  //Choosing which products to display favourite or all
  const displayProducts =
    activeView === "favourites"
      ? filteredProducts.filter((product) => favouriteIds.includes(product.id))
      : activeView === "recently-viewed"
        ? filteredRecentlyViewed
        : filteredProducts;

  //Total products in the currently selected array
  const totalProduct =
    activeView === "favourites"
      ? products.filter((product) => favouriteIds.includes(product.id)).length
      : activeView === "recently-viewed"
        ? recentlyViewed.length
        : products.length;

  //Shown products after search and filter
  const shownProduct = displayProducts.length;

  //Calculate total pages
  const totalPages = Math.ceil(displayProducts.length / itemsPerPage);

  //Calculating start and end indexed
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  //Getting products for the current page
  const paginatedProducts = displayProducts.slice(startIndex, endIndex);

  //display application
  return (
    <main className="container">
      <Header title={title} description={description} />

      {loading && <p role="status"> Loading products...</p>}
      {error && <p role="alert">API Error: {error} </p>}

      {!loading && (
        <>
          <div
            aria-label="Choose a product view"
            className="flex flex-col sm:flex-row gap-3 my-3 sm:justify-end"
          >
            <button
              type="button"
              className={`w-full sm:w-auto px-5 sm:px-7 py-2.5 border border-slate-300 text-sm font-semibold rounded-[5px] cursor-pointer transition-colors 
                ${
                  activeView === "all"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-800 hover:bg-slate-50"
                }`}
              aria-pressed={activeView === "all"}
              onClick={() => setActiveView("all")}
            >
              All Products
            </button>

            <button
              type="button"
              className={`w-full sm:w-auto px-5 sm:px-7 py-2.5 border border-slate-300 text-sm font-semibold rounded-[5px] cursor-pointer transition-colors 
                ${
                  activeView === "favourites"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-800 hover:bg-slate-50"
                }`}
              aria-pressed={activeView === "favourites"}
              onClick={() => setActiveView("favourites")}
            >
              Favourites
            </button>

            <button
              type="button"
              className={`w-full sm:w-auto px-5 sm:px-7 py-2.5 border border-slate-300 text-sm font-semibold rounded-[5px] cursor-pointer transition-colors 
                ${
                  activeView === "recently-viewed"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-800 hover:bg-slate-50"
                }`}
              aria-pressed={activeView === "recently-viewed"}
              onClick={() => setActiveView("recently-viewed")}
            >
              Recently Viewed
            </button>
          </div>

          <Stats totalProduct={totalProduct} shownProduct={shownProduct} />

          <ProductFilters
            search={search}
            category={category}
            sort={sort}
            categories={categories}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
            onSortFilterChange={setSort}
            onClearFilter={() => {
              setSearch("");
              setCategory("all");
              setSort("");
            }}
            itemsPerPage={itemsPerPage}
            setItemsPerPage={setItemsPerPage}
          />

          <p className="text-sm text-light my-4" role="status">
            Showing {shownProduct} of {totalProduct} products.
            {activeView === "favourites" && "Current view: Favourites"}
          </p>

          {activeView === "recently-viewed" ? (
            <RecentlyViewedView
              products={paginatedProducts}
              onUndo={undoLastViewed}
            />
          ) : (
            <ProductList products={paginatedProducts} />
          )}

          <Pagination
            currentPage={currentPage}
            totalPage={totalPages}
            onPageChange={setCurrentPage}
          />

          <Routes>
            <Route
              path="/products/:productTitle"
              element={
                <ProductDetailModal products={products} loading={loading} />
              }
            />
          </Routes>
        </>
      )}
    </main>
  );
}

export default App;
