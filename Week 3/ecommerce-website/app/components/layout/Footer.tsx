import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white px-5 py-10">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h2 className="text-xl font-bold text-blue-600">ShopEase.</h2>

          <p className="mt-3 max-w-sm text-sm text-gray-500">
            Find your favourite products at one convenient place.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-900">Explore</h3>

          <Link href="/" className="text-sm text-gray-500 hover:text-blue-600">
            Home
          </Link>

          <Link
            href="/products"
            className="text-sm text-gray-500 hover:text-blue-600"
          >
            Products
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-gray-900">Support</h3>

          <a
            href="mailto:support@example.com"
            className="text-sm text-gray-500 hover:text-blue-600"
          >
            Contact Us
          </a>

          <a
            href="mailto:support@example.com"
            className="text-sm text-gray-500 hover:text-blue-600"
          >
            Help
          </a>
        </div>
      </div>
    </footer>
  );
}
