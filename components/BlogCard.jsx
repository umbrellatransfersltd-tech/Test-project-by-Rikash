import Link from 'next/link';

export default function BlogCard({ post }) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group border border-gray-100">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative overflow-hidden h-52">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-4 left-4 bg-brand-gold text-brand-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            {post.category}
          </span>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span>{formattedDate}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className="font-bold text-brand-navy text-lg leading-snug mb-3 group-hover:text-brand-gold transition-colors line-clamp-2">
            {post.title}
          </h2>
        </Link>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-5">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400 font-medium">{post.author}</span>
          <Link
            href={`/blog/${post.slug}`}
            className="text-brand-gold text-sm font-semibold hover:underline flex items-center gap-1"
          >
            Read More
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
