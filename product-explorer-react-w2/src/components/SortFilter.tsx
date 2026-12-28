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
    <div className="flex flex-col gap-[7px]">
        <label htmlFor="sortFilter" className="text-sm font-bold">Sort By:</label>

        <select id="sortFilter" className="p-[10px] border text-dark rounded-[5px]" aria-label="Sort products" value={sort} onChange={(e)=> onSortFilterChange(e.target.value as sortOptions)}>
            <option value="default">Default</option>
            {sortOption.map((option)=>(
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    </div>
  )
}

export default SortFilter