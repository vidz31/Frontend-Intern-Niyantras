import type { ProductListFilterSortSearchProps } from "../types"
import CategoryFilter from "./CategoryFilter"
import SearchBar from "./SearchBar"
import SortFilter from "./SortFilter"

function ProductFilters({search,sort, category,categories, onSearchChange, onSortFilterChange, onCategoryChange}: ProductListFilterSortSearchProps) {
  return (
      <section className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-[15px] bg-white p-5 border border-[#ddd] rounded-lg mb-[25px]" aria-label="Search, Category and sorting filters">
        <SearchBar search={search} onSearchChange={onSearchChange}/>
        <CategoryFilter category={category} categories={categories} onCategoryChange={onCategoryChange}/>
        <SortFilter sort={sort} onSortFilterChange={onSortFilterChange}/> 
      </section>
  )
} 

export default ProductFilters