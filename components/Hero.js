import Image from 'next/image';
import Link from 'next/link';

export default function Hero({ article }) {
  if (!article) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 mt-6 mb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        
        {/* Image */}
        <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden shadow">
          <Image
            src={article.image || '/placeholder.jpg'}
            alt={article.title}
            fill
            className="object-cover"
          />
        </div>
        
        {/* Text */}
        <div>
          <Link href={`/articles/${article.slug}`} className="text-3xl md:text-4xl font-bold leading-snug hover:text-red-600">
            {article.title}
          </Link>

          <p className="text-gray-600 mt-3 text-lg">
            {article.summary}
          </p>

          <p className="text-sm text-gray-500 mt-4">
            {article.author} • {new Date(article.publishedAt).toDateString()}
          </p>
        </div>
      </div>
    </section>
  );
}
