import type { ProductListFilterSortSearchProps } from "../types";
import CategoryFilter from "./CategoryFilter";
import ClearFilter from "./ClearFilter";
import SearchBar from "./SearchBar";
import SortFilter from "./SortFilter";

function ProductFilters({
  search,
  sort,
  category,
  categories,
  onSearchChange,
  onSortFilterChange,
  onCategoryChange,
  onClearFilter,
}: ProductListFilterSortSearchProps) {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-[3fr_1fr_1fr_1fr] gap-3.75 bg-white p-5 border border-[#ddd] rounded-lg mb-6.25"
      aria-label="Search, Category and sorting filters"
    >
      <SearchBar search={search} onSearchChange={onSearchChange} />
      <CategoryFilter
        category={category}
        categories={categories}
        onCategoryChange={onCategoryChange}
      />
      <SortFilter sort={sort} onSortFilterChange={onSortFilterChange} />
      <ClearFilter onClearFilter={onClearFilter} />
    </section>
  );
}

export default ProductFilters;
