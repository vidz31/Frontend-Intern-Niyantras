import type { Product, ProductApiResponse } from "../types/product";

const API_URL = "https://dummyjson.com/products?limit=0";

const EXCLUDED_CATEGORIES = ["groceries", "food"];

//Merging categories that represent same shopping category
const CATEGORY_MAPPING: Record<string, string> = {
  "home-decoration": "home-decor",
  "home-decor": "home-decor",
  "skin-care": "beauty",
  fragrances: "fragrances",
  smartphones: "electronics",
  laptops: "electronics",
  tablets: "electronics",
  "mobile-accessories": "electronics",
  "mens-shirts": "fashion",
  "mens-shoes": "fashion",
  "mens-watches": "fashion",
  "womens-bags": "fashion",
  "womens-jewellery": "fashion",
  "womens-watches": "fashion",
  "womens-shoes": "fashion",
  tops: "fashion",
  "kitchen-accessories": "home-living",
  furniture: "home-living",
};

const CATEGORY_LABELS: Record<string, string> = {
  "home-decor": "Home Decor",
  beauty: "Beauty",
  electronics: "Electronics",
  "home-living": "Home & Living",
  sunglasses: "Accessories",
  motorcycle: "Automotive",
  vehicle: "Automotive",
  "sports-accessories": "Sports & Fitness",
};

function getCategoryKey(category: string): string {
  const slug = category
    .toLocaleLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-");

  return CATEGORY_MAPPING[slug] ?? slug;
}

function formatCategory(category: string): string {
  const key = getCategoryKey(category);

  if (CATEGORY_LABELS[key]) {
    return CATEGORY_LABELS[key];
  }

  return key
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

//Remove unwanted products and standardise the category names
function cleanProducts(products: Product[]): Product[] {
  return products
    .filter((product) => {
      const rawCategory = product.category
        .toLowerCase()
        .trim()
        .replace(/[\s_]+/g, "-");

      return !EXCLUDED_CATEGORIES.includes(rawCategory);
    })
    .map((product) => ({
      ...product,
      category: formatCategory(product.category),
    }));
}

//Fetch all products
export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API_URL, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Unable to fetch products");
  }

  const data: ProductApiResponse = await response.json();

  return cleanProducts(data.products);
}

//Fetching products by ID
export async function getProductById(id: number): Promise<Product | null> {
  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Unable to fetch products");
  }

  const product: Product = await response.json();

  const rawCategory = product.category
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-");

  if (EXCLUDED_CATEGORIES.includes(rawCategory)) {
    return null;
  }

  return {
    ...product,
    category: formatCategory(product.category),
  };
}

//Get unique shopping categories
export async function getCategories(): Promise<string[]> {
  const products = await getProducts();

  return Array.from(
    new Set(products.map((product) => product.category)),
  ).sort();
}
