import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-brand-navy text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-brand-gold rounded-full flex items-center justify-center font-bold text-brand-navy text-sm">
              UT
            </div>
            <span className="font-bold text-lg tracking-wide group-hover:text-brand-gold transition-colors">
              Umbrella Transfers
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a
              href="https://umbrellatransfers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-gold transition-colors"
            >
              Book a Transfer
            </a>
            <Link href="/blog" className="hover:text-brand-gold transition-colors">
              Blog
            </Link>
          </nav>

          <a
            href="https://umbrellatransfers.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center px-4 py-2 bg-brand-gold text-brand-navy text-sm font-semibold rounded-full hover:bg-yellow-400 transition-colors"
          >
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
}
