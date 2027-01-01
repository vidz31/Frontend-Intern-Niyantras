import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="my-8 rounded-lg bg-blue-50 px-6 py-14 sm:px-12">
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-blue-600">
          WELCOME TO SHOPEASE
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Find everything you need in one place.
        </h1>

        <p className="mt-4 text-sm leading-7 text-gray-600">
          Explore our collection of products across different categories and
          find something you love.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-block rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Explore Products →
        </Link>
      </div>
    </section>
  );
}
