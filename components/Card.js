import Image from 'next/image';
import Link from 'next/link';

export default function Card({ article }) {
  const imageSrc = article.image || '/placeholder.jpg';

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="block bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition"
    >
      <div className="relative w-full h-48">
        <Image
          src={imageSrc}
          alt={article.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold line-clamp-2 hover:text-red-600">
          {article.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">{article.author}</p>
      </div>
    </Link>
  );
}
