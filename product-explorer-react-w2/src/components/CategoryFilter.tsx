import type { CategoryFilterProps } from "../types"

function CategoryFilter({category, categories, onCategoryChange}:CategoryFilterProps) {
  return (
    <div className="filter-group">
        <label htmlFor="categoryFilter">Category:</label>\
        <select value={category} id="categoryFilter" onChange={(e)=>{onCategoryChange(e.target.value)}}>
            <option value="all">All</option>
            {categories.map((item)=>(
                <option key={item} value={item}>{item}</option>
            ))}
        </select>
    </div>
  )
}

export default CategoryFilter