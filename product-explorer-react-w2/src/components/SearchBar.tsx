import type { SearchBarProps } from "../types"

function SearchBar({search, onSearchChange}: SearchBarProps) {

  return (
    <div className="flex flex-col gap-[7px]">
        <label htmlFor="searchInput" className="text-sm font-bold">Search</label>
        <input type="text" id="searchInput" aria-label="Search products" placeholder="Search products are..." className="p-[7px] border text-dark rounded-[5px]" value={search} onChange={(e)=>{onSearchChange(e.target.value)}}/>
    </div>
  )
}

export default SearchBar