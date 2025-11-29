import Head from 'next/head';
import fs from 'fs';
import path from 'path';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Footer from '../components/Footer';

export default function Home({ articles, featured }) {
  return (
    <>
      <Head>
        <title>LiveHinduClone — Home</title>
        <meta name="description" content="A simplified clone of LiveHindustan home page — demo project" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "itemListElement": articles.slice(0,10).map((a, i) => ({
                "@type": "ListItem",
                "position": i + 1,
                "url": `https://example.com/articles/${a.slug}`,
                "name": a.title
              }))
            })
          }}
        />
      </Head>

      <Nav />
      <main className="body-bg">
        <Hero article={featured} />

        <div className="max-w-6xl mx-auto px-4 py-6">
          <h2 className="text-xl font-bold mb-4">Latest News</h2>
          {articles.length === 0 ? (
            <div className="text-center py-12">No news available right now.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map(a => <Card key={a.id} article={a} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export async function getStaticProps() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'articles.json');
    const json = fs.readFileSync(filePath, 'utf-8');
    const articles = JSON.parse(json);

    const sorted = articles.sort((a,b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    const featured = sorted[0] || null;

    return {
      props: {
        articles: sorted,
        featured,
      },
      revalidate: 60
    };
  } catch (err) {
    console.error(err);
    return {
      props: {
        articles: [],
        featured: null
      },
      revalidate: 60
    };
  }
}
