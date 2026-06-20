import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About DealsDecoded — Media Stock LLC',
  description: 'DealsDecoded is a property of Media Stock LLC, a Covian Company. Our mission is to help consumers find genuine savings through honest, research-backed guides.',
  alternates: {
    canonical: 'https://www.dealsdecoded.com/about',
  },
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5">
            About <span className="text-cta">DealsDecoded</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We believe consumers deserve honest information to make better financial decisions. No hype, no fake urgency — just research-backed guides and genuine savings.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-site-bg">
        <div className="max-w-3xl mx-auto prose-deals space-y-6">
          <h2 className="text-2xl font-extrabold text-primary-dark">Our Mission</h2>
          <p className="text-site-text leading-relaxed">
            DealsDecoded exists to cut through the noise of manufactured urgency, inflated reference prices, and misleading marketing that surrounds most "deal" content online. We research and publish honest, actionable guides that help everyday consumers find genuine savings across home, finance, health, insurance, auto, and travel.
          </p>
          <p className="text-site-text leading-relaxed">
            The average American household wastes $2,000-5,000 per year on avoidable overpayments — paying too much for insurance, not knowing about available rebates, or missing the right time to refinance debt. Our goal is to close that gap with clear, research-backed guidance.
          </p>

          <h2 className="text-2xl font-extrabold text-primary-dark">Our Editorial Standards</h2>
          <p className="text-site-text leading-relaxed">
            Every guide published on DealsDecoded goes through our editorial process, which includes market research, price verification, and third-party validation. We do not allow advertisers to influence editorial content. We clearly disclose when content is sponsored or when we may earn a referral commission on products we recommend.
          </p>
          <p className="text-site-text leading-relaxed">
            We update our guides regularly to ensure accuracy. Prices, rates, and program availability change frequently — we aim to catch and correct outdated information as quickly as possible.
          </p>

          <h2 className="text-2xl font-extrabold text-primary-dark">How We Make Money</h2>
          <p className="text-site-text leading-relaxed">
            DealsDecoded earns referral commissions when readers use links to products and services we recommend. These commissions do not affect the editorial independence of our guides. We only recommend products and services we believe deliver genuine value to consumers. When we have a financial relationship with a provider, we disclose it clearly.
          </p>

          <h2 className="text-2xl font-extrabold text-primary-dark">About Media Stock LLC</h2>
          <p className="text-site-text leading-relaxed">
            DealsDecoded is a property of Media Stock LLC, a Covian Company. Media Stock LLC publishes consumer information websites designed to help everyday Americans make smarter financial decisions.
          </p>

          <address className="not-italic bg-white border border-border rounded-xl p-6 text-site-text">
            <strong className="text-primary-dark block mb-1">Media Stock LLC</strong>
            131 Continental Dr Suite 305<br />
            Newark, DE 19713<br />
            <span className="text-muted text-sm mt-2 block">A Covian Company</span>
          </address>

          <div className="pt-4">
            <Link
              href="/offers/free-savings-assessment"
              className="inline-block bg-cta hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Get Your Free Savings Assessment →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
