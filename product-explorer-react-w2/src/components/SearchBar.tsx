import type { SearchBarProps } from "../types"

function SearchBar({search, onSearchChange}: SearchBarProps) {

  return (
    <div className="filter-group">
        <label htmlFor="searchInput">Search</label>
        <input type="text" id="searchInput" placeholder="Search products are..." value={search} onChange={(e)=>{onSearchChange(e.target.value)}}/>
    </div>
  )
}

export default SearchBar