import type { Metadata } from 'next'
import Link from 'next/link'
import EmailCapture from '@/components/EmailCapture'
import { categories } from '@/lib/categories-data'
import { blogPosts } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'DealsDecoded — Smart Savings Start Here',
  description: 'Decode the best deals on home, finance, health, insurance, auto, and travel. Research-backed guides that help you save more on what matters most.',
  alternates: {
    canonical: 'https://www.dealsdecoded.com',
  },
}

const trustBadges = [
  { label: 'CEO Times', subtitle: 'Featured' },
  { label: 'USA News', subtitle: 'As Seen In' },
  { label: 'BizWeekly', subtitle: 'Contributor' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary-dark text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-primary-accent/20 text-primary-accent text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
            2026 Savings Guides Now Updated
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Smart Savings Start Here.{' '}
            <span className="text-cta">Decode the Best Deals.</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Research-backed guides and honest comparisons that help you save more on home, finance, health, insurance, auto, and travel. Stop guessing. Start saving.
          </p>
          <div className="max-w-md mx-auto">
            <EmailCapture
              title="Get Your Free Savings Report"
              subtitle="Enter your details for a personalized savings assessment based on your location and needs."
              buttonText="Get Free Report →"
              context="homepage-hero"
            />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-white border-y border-border py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
            <p className="text-muted text-xs font-semibold uppercase tracking-widest whitespace-nowrap">
              As Featured In
            </p>
            <div className="flex items-center gap-6 sm:gap-10">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex flex-col items-center">
                  <span className="text-xs text-muted uppercase tracking-wide">{badge.subtitle}</span>
                  <span className="text-primary-dark font-bold text-base sm:text-lg leading-tight">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="py-16 px-4 bg-site-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark mb-4">
              Find Savings in Every Category
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              From cutting your insurance bill to finding the best travel deals — we cover every major spending category with the depth and honesty you need to save more.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group bg-card-bg border border-border rounded-xl p-6 hover:border-primary-accent hover:shadow-md transition-all duration-200"
              >
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="text-lg font-bold text-primary-dark mb-2 group-hover:text-primary-accent transition-colors">
                  {cat.name}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{cat.description}</p>
                <div className="mt-4 text-primary-accent text-sm font-semibold group-hover:underline">
                  Explore deals →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-white border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark mb-4">
              How DealsDecoded Works
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              We cut through the noise so you can find genuine savings — not marketing theater.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Know the Real Price',
                description: 'Most "deals" online are manufactured. We give you the research tools and price history data to know when something is actually worth buying.',
              },
              {
                number: '02',
                title: 'Compare the Right Way',
                description: 'Our guides teach you exactly what to compare — not just price, but coverage, quality, terms, and total cost of ownership.',
              },
              {
                number: '03',
                title: 'Save with Confidence',
                description: 'Act on savings you can trust. Our research-backed recommendations are vetted against real market data, not just advertised claims.',
              },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-dark text-cta text-xl font-extrabold mb-5">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-primary-dark mb-3">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/offers/free-savings-assessment"
              className="inline-block bg-cta hover:bg-yellow-500 text-white font-bold text-base px-8 py-4 rounded-lg transition-colors shadow-md"
            >
              Get Your Free Savings Assessment
            </Link>
            <p className="text-muted text-xs mt-3">No credit card required. No spam. Just real savings opportunities.</p>
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="py-16 px-4 bg-site-bg border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark mb-4">
              Latest Savings Guides
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              In-depth guides written by our editorial team to help you save more on the things that matter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-card-bg border border-border rounded-xl p-6 hover:border-primary-accent hover:shadow-md transition-all duration-200"
              >
                <div className="text-xs font-bold text-primary-accent uppercase tracking-wide mb-2">{post.category}</div>
                <h3 className="text-lg font-bold text-primary-dark mb-3 group-hover:text-primary-accent transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{post.description}</p>
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>{post.readTime}</span>
                  <span className="text-primary-accent font-semibold group-hover:underline">Read more →</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/blog"
              className="inline-block border-2 border-primary-accent text-primary-accent hover:bg-primary-accent hover:text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              View All Guides
            </Link>
          </div>
        </div>
      </section>

      {/* State Guides Promo */}
      <section className="py-14 px-4 bg-primary-accent/5 border-t border-border">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary-dark mb-4">
            Local Deals for Every State
          </h2>
          <p className="text-muted mb-8 max-w-2xl mx-auto">
            Savings opportunities vary by location. Find the best deals and programs available in your state — from state-specific insurance programs to local utility rebates.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {['California', 'Texas', 'Florida', 'New York', 'Colorado', 'Georgia', 'North Carolina', 'Tennessee'].map((state) => (
              <Link
                key={state}
                href={`/${state.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-white border border-border text-primary-dark text-sm font-medium px-4 py-2 rounded-full hover:border-primary-accent hover:text-primary-accent transition-colors"
              >
                {state}
              </Link>
            ))}
            <Link
              href="/alabama"
              className="bg-primary-dark text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-primary-accent transition-colors"
            >
              View All 50 States →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-primary-dark text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Ready to Start Saving?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Get your free personalized savings assessment. We&apos;ll identify your best opportunities to save across all categories based on your location and situation.
          </p>
          <div className="max-w-md mx-auto">
            <EmailCapture
              title=""
              subtitle=""
              buttonText="Get My Free Savings Report →"
              context="homepage-bottom-cta"
            />
          </div>
        </div>
      </section>
    </>
  )
}
