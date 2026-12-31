export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  description: string;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  images: string[];
  thumbnail: string;
}

export type sortOptions =
  | "price_asc"
  | "price_desc"
  | "title_asc"
  | "title_desc";

export type productCard = Pick<
  Product,
  "id" | "title" | "category" | "price" | "description" | "thumbnail"
>;

export interface productDetailModalProps {
  products: Product[];
  loading: boolean;
}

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
  totalProduct: number;
  shownProduct: number;
}

export interface ProductListProps {
  products: Product[];
}

export interface SearchBarProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export interface CategoryFilterProps {
  category: string;
  categories: string[];
  onCategoryChange: (value: string) => void;
}

export interface SortFilterProps {
  sort: sortOptions | "";
  onSortFilterChange: (value: sortOptions | "") => void;
}

export interface ClearFilterProps {
  onClearFilter: () => void;
}

export interface ChangePageSizeProps {
  itemsPerPage: number;
  setItemsPerPage: (size: number) => void;
}

export interface ProductListFilterSortSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  categories: string[];
  onCategoryChange: (value: string) => void;
  sort: sortOptions | "";
  onSortFilterChange: (value: sortOptions | "") => void;
  onClearFilter: () => void;
  itemsPerPage: number;
  setItemsPerPage: (size: number) => void;
}

export interface ProductContextType {
  favouriteIds: number[];
  toggleFavourite: (id: number) => void;
  recentlyViewed: number[];
  addRecentlyViewed: (id: number) => void;
  undoLastViewed: () => void;
}

export interface RecentlyViewedProps {
  products: Product[];
  onUndo: () => void;
}

export type ActiveView = "all" | "favourites" | "recently-viewed";

export interface PaginationProps {
  currentPage: number;
  totalPage: number;
  onPageChange: (page: number) => void;
}
