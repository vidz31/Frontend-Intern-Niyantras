import type { ProductListFilterSortSearchProps } from "../types";
import CategoryFilter from "./CategoryFilter";
import ClearFilter from "./ClearFilter";
import SearchBar from "./SearchBar";
import SortFilter from "./SortFilter";
import ChangePageSize from "./ChangePageSize";

function ProductFilters({
  search,
  sort,
  category,
  categories,
  onSearchChange,
  onSortFilterChange,
  onCategoryChange,
  onClearFilter,
  itemsPerPage,
  setItemsPerPage,
}: ProductListFilterSortSearchProps) {
  return (
    <section
      className="
        mb-6 grid grid-cols-1 gap-4
        rounded-xl border border-slate-200
        bg-white p-5 shadow-sm
        sm:grid-cols-2
        lg:grid-cols-[minmax(250px,2fr)_minmax(145px,1fr)_minmax(175px,1.1fr)_max-content_minmax(185px,1.25fr)]
        lg:items-end
      "
      aria-label="Search, category and sorting filters"
    >
      {/* Search */}
      <div className="min-w-0">
        <SearchBar search={search} onSearchChange={onSearchChange} />
      </div>

      {/* Category */}
      <div className="min-w-0">
        <CategoryFilter
          category={category}
          categories={categories}
          onCategoryChange={onCategoryChange}
        />
      </div>

      {/* Sort */}
      <div className="min-w-0">
        <SortFilter sort={sort} onSortFilterChange={onSortFilterChange} />
      </div>

      {/* Clear Filters */}
      <div className="flex items-end">
        <ClearFilter onClearFilter={onClearFilter} />
      </div>

      {/* Products per Page */}
      <div className="min-w-0">
        <ChangePageSize
          itemsPerPage={itemsPerPage}
          setItemsPerPage={setItemsPerPage}
        />
      </div>
    </section>
  );
}

export default ProductFilters;
