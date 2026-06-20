/**
 * /states/[state] route — secondary state pages at /states/alabama etc.
 * The canonical state pages live at /[category]/page.tsx (which handles /alabama etc.)
 * This route serves /states/alabama as an alternate URL.
 */
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { states, getStateBySlug } from '@/lib/states-data'
import { categories } from '@/lib/categories-data'
import EmailCapture from '@/components/EmailCapture'

interface PageProps {
  params: { state: string }
}

export function generateStaticParams() {
  return states.map((s) => ({ state: s.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const state = getStateBySlug(params.state)
  if (!state) return {}

  return {
    title: `Best Deals & Savings in ${state.name} — 2026`,
    description: `Find top-rated deals on home services, insurance, financial products, and more in ${state.name}. Compare providers and start saving today.`,
    alternates: {
      canonical: `https://www.dealsdecoded.com/${state.slug}`,
    },
  }
}

export default function StatePage({ params }: PageProps) {
  const state = getStateBySlug(params.state)
  if (!state) notFound()

  return (
    <>
      <section className="bg-primary-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5">
            Best Deals &amp; Savings in{' '}
            <span className="text-cta">{state.name}</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Find top-rated deals on home services, insurance, financial products, and more in {state.name} ({state.abbr}).
          </p>
          <div className="max-w-md mx-auto">
            <EmailCapture
              title={`Get ${state.name} Savings Report`}
              subtitle={`Personalized savings for ${state.name} residents.`}
              buttonText="Get Free Report →"
              context={`states-page-${state.slug}`}
            />
          </div>
        </div>
      </section>

      <section className="py-14 px-4 bg-site-bg">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-extrabold text-primary-dark mb-8 text-center">
            Browse Deals by Category for {state.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group bg-card-bg border border-border rounded-xl p-4 text-center hover:border-primary-accent hover:shadow-md transition-all duration-200"
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className="text-sm font-semibold text-primary-dark group-hover:text-primary-accent transition-colors">
                  {cat.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-primary-dark text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold mb-3">
            Start Saving in {state.name} Today
          </h2>
          <p className="text-gray-300 mb-6">
            Get a free personalized savings report for {state.name} residents.
          </p>
          <Link
            href="/offers/free-savings-assessment"
            className="inline-block bg-cta hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Get My Free Assessment →
          </Link>
        </div>
      </section>
    </>
  )
}
