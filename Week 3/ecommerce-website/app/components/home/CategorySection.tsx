import type { CategorySectionProps } from "@/app/types/product";
import Link from "next/link";
import SectionHeading from "../products/SectionHeading";

export default function CategorySection({ categories }: CategorySectionProps) {
  return (
    <section className="py-10">
      <SectionHeading
        title="Shop by Category"
        description="Explore products from different categories."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            href="/products"
            key={category}
            className="rounded-lg border border-gray-200 bg-white p-5 text-center font-semibold text-gray-800 transition hover:border-blue-500 hover:text-blue-600"
          >
            {category}
          </Link>
        ))}
      </div>
    </section>
  );
}
