import type { CategoryFilterProps } from "../types";

function CategoryFilter({
  category,
  categories,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-col gap-1.75">
      <label htmlFor="categoryFilter" className="text-sm font-bold">
        Category:
      </label>
      <select
        className="p-2.5 border text-dark rounded-[5px]"
        aria-label="Filter products"
        value={category}
        id="categoryFilter"
        onChange={(e) => {
          onCategoryChange(e.target.value);
        }}
      >
        <option value="all">All</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
