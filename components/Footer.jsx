import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-brand-gold rounded-full flex items-center justify-center font-bold text-brand-navy text-sm">
                UT
              </div>
              <span className="font-bold text-white text-lg">Umbrella Transfers</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Premium airport and city transfer services. Reliable, comfortable, and on time — every journey.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://umbrellatransfers.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                  Book a Transfer
                </a>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-gold transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>info@umbrellatransfers.com</li>
              <li>Available 24/7 for bookings</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Umbrella Transfers. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
