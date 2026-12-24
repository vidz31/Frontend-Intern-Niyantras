import type { ProductListFilterSortSearchProps } from "../types"
import CategoryFilter from "./CategoryFilter"
import SearchBar from "./SearchBar"
import SortFilter from "./SortFilter"

function ProductFilters({search,sort, category,categories, onSearchChange, onSortFilterChange, onCategoryChange}: ProductListFilterSortSearchProps) {
  return (
    <>
        <section className="filterSection">
            <SearchBar search={search} onSearchChange={onSearchChange}/>
            <CategoryFilter category={category} categories={categories} onCategoryChange={onCategoryChange}/>
            <SortFilter sort={sort} onSortFilterChange={onSortFilterChange}/> 
      </section>
 
    </>
  )
}

export default ProductFilters