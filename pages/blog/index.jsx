import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BlogCard from '../../components/BlogCard';
import { getAllPosts } from '../../lib/posts';

export async function getStaticProps() {
  const posts = getAllPosts();
  return { props: { posts } };
}

export default function BlogIndex({ posts }) {
  const [featured, ...rest] = posts;

  const formattedFeaturedDate = featured
    ? new Date(featured.date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <>
      <Head>
        <title>Blog — Umbrella Transfers</title>
        <meta
          name="description"
          content="Travel tips, destination guides, and transfer advice from the Umbrella Transfers team."
        />
      </Head>

      <Header />

      {/* Page Hero */}
      <section className="bg-brand-navy text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-brand-gold text-brand-navy text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Our Blog
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">
            Travel Tips &amp; Destination Guides
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Expert advice, travel inspiration, and everything you need to know about getting around in style — from the Umbrella Transfers team.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Featured Post */}
        {featured && (
          <section className="mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-6">
              Featured Post
            </h2>
            <a href={`/blog/${featured.slug}`} className="group grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow bg-white border border-gray-100">
              <div className="relative h-64 md:h-auto overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-brand-gold text-brand-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {featured.category}
                </span>
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                  <span>{formattedFeaturedDate}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-brand-navy leading-snug mb-4 group-hover:text-brand-gold transition-colors">
                  {featured.title}
                </h3>
                <p className="text-gray-500 leading-relaxed mb-6 line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">{featured.author}</span>
                  <span className="inline-flex items-center gap-1 text-brand-gold font-semibold text-sm">
                    Read Article
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          </section>
        )}

        {/* All Posts Grid */}
        {rest.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-6">
              Latest Posts
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map(post => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        {posts.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">No blog posts yet. Check back soon!</p>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
