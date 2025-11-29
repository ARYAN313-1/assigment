import Head from 'next/head';
import fs from 'fs';
import path from 'path';
import Nav from '../../components/Nav';
import ArticleContent from '../../components/ArticleContent';
import Footer from '../../components/Footer';

export default function ArticlePage({ article }) {
  if (!article) {
    return (
      <>
        <Nav />
        <main className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center">Article not found.</div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{article.title}</title>
        <meta name="description" content={article.summary} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.summary} />
      </Head>

      <Nav />
      <ArticleContent article={article} />
      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  const filePath = path.join(process.cwd(), 'data', 'articles.json');
  const json = fs.readFileSync(filePath, 'utf-8');
  const articles = JSON.parse(json);

  const paths = articles.map(a => ({ params: { slug: a.slug } }));

  return {
    paths,
    fallback: 'blocking'
  };
}

export async function getStaticProps({ params }) {
  const filePath = path.join(process.cwd(), 'data', 'articles.json');
  const json = fs.readFileSync(filePath, 'utf-8');
  const articles = JSON.parse(json);
  const article = articles.find(a => a.slug === params.slug) || null;

  if (!article) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: { article },
    revalidate: 60
  };
}
