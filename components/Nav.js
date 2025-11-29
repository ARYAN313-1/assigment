import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-red-600">
          LiveHinduClone
        </Link>

        <div className="hidden md:flex space-x-6 font-medium text-gray-700">
          <Link href="/" className="hover:text-red-600">Home</Link>
          <Link href="/category/politics" className="hover:text-red-600">Politics</Link>
          <Link href="/category/business" className="hover:text-red-600">Business</Link>
          <Link href="/category/lifestyle" className="hover:text-red-600">Lifestyle</Link>
        </div>
      </div>
    </nav>
  );
}
