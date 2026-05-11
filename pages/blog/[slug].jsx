import Head from 'next/head';
import Link from 'next/link';
import { marked } from 'marked';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BlogCard from '../../components/BlogCard';
import { getAllPosts, getAllSlugs, getPostBySlug } from '../../lib/posts';

export async function getStaticPaths() {
  const paths = getAllSlugs();
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug);
  const allPosts = getAllPosts();
  const related = allPosts.filter(p => p.slug !== params.slug).slice(0, 3);

  return {
    props: {
      post: { ...post, contentHtml: marked(post.content) },
      related,
    },
  };
}

export default function BlogPost({ post, related }) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <>
      <Head>
        <title>{post.title} — Umbrella Transfers Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.coverImage} />
      </Head>

      <Header />

      {/* Hero */}
      <div className="relative w-full h-[60vh] min-h-[420px] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
            <span className="inline-block bg-brand-gold text-brand-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-300 text-sm">
              <span>{post.author}</span>
              <span>·</span>
              <span>{formattedDate}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-10">
          <Link href="/" className="hover:text-brand-gold transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-brand-gold transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-gray-600 truncate max-w-[200px]">{post.title}</span>
        </nav>

        {/* Excerpt lead */}
        <p className="text-xl text-gray-500 leading-relaxed mb-10 border-l-4 border-brand-gold pl-5 italic">
          {post.excerpt}
        </p>

        {/* Body */}
        <article
          className="prose-blog"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {/* CTA Banner */}
        <div className="mt-16 bg-brand-navy rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Ready to Travel in Comfort?</h3>
          <p className="text-gray-300 mb-6 max-w-md mx-auto">
            Book a reliable transfer with Umbrella Transfers and enjoy stress-free journeys every time.
          </p>
          <a
            href="https://umbrellatransfers.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-gold text-brand-navy font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition-colors"
          >
            Book Your Transfer
          </a>
        </div>

        {/* Back link */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-brand-gold font-semibold hover:underline"
          >
            <svg className="w-4 h-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            Back to Blog
          </Link>
        </div>
      </main>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="bg-brand-light py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-6">
              You Might Also Like
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map(post => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
