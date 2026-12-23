export interface Product {
    readonly id: number;
    title: string;
    category: string;
    price: number;
}

export type sortOptions = "price_asc" | "price_desc" | "title_asc" | "title_desc";

export type productCard = Pick<Product, "title" | "category"| "price">;

export interface productApiResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}