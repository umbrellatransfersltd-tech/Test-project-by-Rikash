import Link from 'next/link';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Umbrella Transfers — Reliable Airport & City Transfers</title>
        <meta name="description" content="Premium transfer services for airports and cities worldwide." />
      </Head>
      <Header />
      <main className="min-h-screen flex flex-col items-center justify-center bg-brand-light px-4">
        <div className="text-center max-w-2xl">
          <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center font-bold text-brand-navy text-2xl mx-auto mb-6">
            UT
          </div>
          <h1 className="text-4xl font-bold text-brand-navy mb-4">Umbrella Transfers</h1>
          <p className="text-gray-500 text-lg mb-8">
            Reliable, comfortable airport and city transfers — available 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://umbrellatransfers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-brand-navy text-white font-semibold rounded-full hover:bg-brand-dark transition-colors"
            >
              Book a Transfer
            </a>
            <Link
              href="/blog"
              className="px-8 py-3 bg-brand-gold text-brand-navy font-semibold rounded-full hover:bg-yellow-400 transition-colors"
            >
              Read Our Blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
