import Image from 'next/image';

export default function ArticleContent({ article }) {
  return (
    <div className="max-w-3xl mx-auto px-4 mt-10 pb-20">
      
      <h1 className="text-4xl font-bold leading-tight">{article.title}</h1>

      <p className="text-gray-500 mt-2 mb-6">
        {article.author} • {new Date(article.publishedAt).toDateString()}
      </p>

      <div className="relative w-full h-80 rounded-xl overflow-hidden shadow">
        <Image
          src={article.image || '/placeholder.jpg'}
          alt={article.title}
          fill
          className="object-cover"
        />
      </div>

      <div
        className="prose prose-lg mt-8"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </div>
  );
}
