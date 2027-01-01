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

export interface ProductApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

//Category section props
export interface CategorySectionProps {
  categories: string[];
}

//Section Header Props
export interface SectionHeaderProps {
  title: string,
  description: string;
}

//Product Card Props
export interface ProductCardProps {
  product: Product;
}

//Product Grid Props
export interface ProductGridProps {
  products: Product[];
}

// Prop for Product ID - dynamic
export interface ProductDetailsPageProps {
  params: Promise<{id: string}>
}