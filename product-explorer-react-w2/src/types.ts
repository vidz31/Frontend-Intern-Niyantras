export interface Product {
    readonly id: number;
    title: string;
    category: string;
    price: number;
    description: string;
    discountPercentage: number;
    rating: number;
    stock:number;
    brand: string;
    images: string[];
    thumbnail: string;
}

export type sortOptions = "price_asc" | "price_desc" | "title_asc" | "title_desc";

export type productCard = Pick<Product, "id" | "title" | "category"| "price" | "description" | "discountPercentage" | "rating" | "stock" | "brand" | "thumbnail">;

export interface productApiResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

export interface HeaderProps {
    title: string;
    description: string;
}

export interface StatsProp {
    totalProduct : number;
    shownProduct : number;
}

export interface ProductListProps {
    products: Product[];
}

export interface SearchBarProps {
    search: string;
    onSearchChange: (value: string) => void
}

export interface CategoryFilterProps {
    category: string;
    categories: string[];
    onCategoryChange: (value: string) => void
}

export interface SortFilterProps {
    sort: sortOptions | "";
    onSortFilterChange: (value: sortOptions | "") => void
}

export interface ProductListFilterSortSearchProps {
    search: string;
    onSearchChange: (value: string) => void
    category: string;
    categories: string[];
    onCategoryChange: (value: string) => void
    sort: sortOptions | "";
    onSortFilterChange: (value: sortOptions | "") => void 
}

export interface FavouritesContextType {
    favouriteIds: number[];
    toggleFavourite: (id: number) => void
}