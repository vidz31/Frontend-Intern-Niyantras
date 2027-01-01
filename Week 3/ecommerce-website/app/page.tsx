import HeroSection from "./components/home/HeroSection";
import CategorySection from "./components/home/CategorySection";
import ProductGrid from "./components/products/ProductGrid";
import SectionHeading from "./components/products/SectionHeading";
import { getProducts, getCategories } from "./lib/products";

export default async function HomePage() {
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <main className="mx-auto max-w-7xl px-5">
      <HeroSection />

      <CategorySection categories={categories} />

      <section className="py-10">
        <SectionHeading
          title="Featured Products"
          description="Check out some of our popular products."
        />

        <ProductGrid products={products.slice(0, 8)} />
      </section>
    </main>
  );
}
