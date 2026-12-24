import type { SortFilterProps, sortOptions } from "../types"

function SortFilter({sort,onSortFilterChange}: SortFilterProps) {
    const sortOption: {value: sortOptions, label:string}[] = [
        {
            value: "price_asc",
            label: "Price: Low to High"
        },
        {
            value: "price_desc",
            label: "Price: High to Low"
        },
        {
            value: "title_asc",
            label: "Title: A-Z"
        },
        {
            value: "title_desc",
            label: "Title: Z-A"
        }
    ]

  return (
    <div className="filter-group">
        <label htmlFor="sortFilter">Sort By:</label>

        <select id="sortFilter" value={sort} onChange={(e)=> onSortFilterChange(e.target.value)}>
            <option value="default">Default</option>
            {sortOption.map((option)=>(
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    </div>
  )
}

export default SortFilter