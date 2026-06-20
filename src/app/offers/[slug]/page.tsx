import type { Metadata } from 'next'
import EmailCapture from '@/components/EmailCapture'
import { notFound } from 'next/navigation'

interface PageProps {
  params: { slug: string }
}

const offers = [
  {
    slug: 'free-savings-assessment',
    title: 'Get Your Free Savings Assessment',
    subtitle: 'Discover how much you could be saving across home, insurance, finance, health, auto, and travel.',
    bullets: [
      'Personalized savings opportunities based on your location',
      'Insurance comparison report for your state',
      'Home services cost-cutting guide',
      'Travel rewards optimization strategy',
      'Finance product upgrade opportunities',
    ],
    ctaText: 'Get My Free Assessment →',
    disclaimer: 'No credit card required. No spam. We respect your privacy.',
  },
]

export async function generateStaticParams() {
  return offers.map((offer) => ({
    slug: offer.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const offer = offers.find((o) => o.slug === params.slug)
  if (!offer) return { title: 'Not Found' }

  return {
    title: `${offer.title} — DealsDecoded`,
    description: offer.subtitle,
    robots: { index: false, follow: true },
    alternates: {
      canonical: `https://www.dealsdecoded.com/offers/${offer.slug}`,
    },
  }
}

export default function OfferPage({ params }: PageProps) {
  const offer = offers.find((o) => o.slug === params.slug)
  if (!offer) notFound()

  return (
    <section className="min-h-screen bg-primary-dark flex items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full">
        {/* Headline */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-5">🔍</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            {offer.title}
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            {offer.subtitle}
          </p>
        </div>

        {/* Benefit bullets */}
        <div className="bg-primary-accent/10 border border-primary-accent/30 rounded-xl p-6 mb-8">
          <h2 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">
            What You&apos;ll Get:
          </h2>
          <ul className="space-y-3">
            {offer.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-gray-200 text-sm">
                <span className="text-cta font-bold mt-0.5">✓</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <EmailCapture
          title="Start Saving Now"
          subtitle="Fill out the form below to get your free personalized savings assessment."
          buttonText={offer.ctaText}
          context={`offer-${offer.slug}`}
          showName={true}
          showZip={true}
        />

        <p className="text-center text-gray-500 text-xs mt-4">
          {offer.disclaimer}
        </p>

        {/* Trust signals */}
        <div className="grid grid-cols-3 gap-4 mt-8 text-center">
          {[
            { icon: '🔒', text: 'Secure & Private' },
            { icon: '🚫', text: 'No Spam, Ever' },
            { icon: '⚡', text: 'Instant Access' },
          ].map((item) => (
            <div key={item.text} className="flex flex-col items-center gap-1">
              <span className="text-2xl">{item.icon}</span>
              <span className="text-gray-400 text-xs">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
