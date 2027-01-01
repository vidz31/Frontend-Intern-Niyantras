import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Link href="/" className="text-xl font-bold text-blue-600">
          ECOMMERCE WEBSITE
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link href="/products" className="hover:text-blue-600">
            Products
          </Link>
        </nav>

        <Link
          href="/products"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Shop Now
        </Link>
      </div>
    </header>
  );
}
