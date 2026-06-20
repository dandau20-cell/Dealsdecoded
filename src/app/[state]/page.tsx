/**
 * Root-level state page handler: /alabama, /california, etc.
 *
 * NOTE: The [category] directory at this same level conflicts with this [state] directory.
 * Next.js does not allow two dynamic segment names at the same route level.
 *
 * ACTION REQUIRED — delete the conflicting folder from your Mac Terminal:
 *   rm -rf ~/Desktop/DealsDecoded/src/app/\[category\]
 *
 * Once [category] is deleted, this file handles all root-level dynamic routes:
 *   /alabama → state page
 *   /home → redirect to /categories/home
 *   etc.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import EmailCapture from '@/components/EmailCapture'
import { states, getStateBySlug } from '@/lib/states-data'
import { categories, getCategoryBySlug } from '@/lib/categories-data'
import { notFound, redirect } from 'next/navigation'

interface PageProps {
  params: { state: string }
}

export function generateStaticParams() {
  const stateParams = states.map((s) => ({ state: s.slug }))
  const categoryParams = categories.map((c) => ({ state: c.slug }))
  return [...stateParams, ...categoryParams]
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const state = getStateBySlug(params.state)
  if (state) {
    return {
      title: `Best Deals & Savings in ${state.name} — 2026 Guide`,
      description: `Find the best deals, discounts, and savings programs in ${state.name}. Compare insurance rates, home services, auto deals, and more for ${state.abbr} residents.`,
      alternates: { canonical: `https://www.dealsdecoded.com/${state.slug}` },
    }
  }

  const category = getCategoryBySlug(params.state)
  if (category) {
    return {
      title: `${category.name} Deals & Savings — 2026 Guide`,
      description: category.description,
      alternates: { canonical: `https://www.dealsdecoded.com/categories/${category.slug}` },
    }
  }

  return { title: 'Not Found' }
}

export default function DynamicRootPage({ params }: PageProps) {
  // Category slugs: redirect to /categories/[slug]
  const category = getCategoryBySlug(params.state)
  if (category) {
    redirect(`/categories/${params.state}`)
  }

  // State slugs: render state page
  const state = getStateBySlug(params.state)
  if (!state) notFound()

  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-primary-accent/20 text-primary-accent text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5">
            {state.name} Savings Guide
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5">
            Best Deals &amp; Savings in{' '}
            <span className="text-cta">{state.name}</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Your 2026 guide to finding real savings across home, finance, health, insurance, auto, and travel in {state.name}. Local programs, state-specific deals, and insider tips for {state.abbr} residents.
          </p>
          <div className="max-w-md mx-auto">
            <EmailCapture
              title={`Get ${state.name} Savings Report`}
              subtitle={`Personalized savings opportunities for ${state.name} residents.`}
              buttonText="Get Free Report →"
              context={`state-hero-${state.slug}`}
            />
          </div>
        </div>
      </section>

      {/* State-specific highlights */}
      <section className="py-14 px-4 bg-white border-b border-border">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-extrabold text-primary-dark mb-6 text-center">
            Top Savings Opportunities in {state.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Auto Insurance Comparison',
                text: `${state.name} residents who compare auto insurance quotes save an average of $700/year. Rates vary significantly between providers in ${state.abbr}.`,
                icon: '🚗',
              },
              {
                title: 'Home Energy Rebates',
                text: `${state.name} utilities offer rebates on smart thermostats, insulation, and HVAC upgrades. Many homeowners qualify for $200–$1,000 in rebates.`,
                icon: '⚡',
              },
              {
                title: 'Medicare & Health Plans',
                text: `Open enrollment is the best time to compare health plans in ${state.name}. Switching plans can save ${state.abbr} residents hundreds per year.`,
                icon: '🏥',
              },
              {
                title: 'State Tax Credits',
                text: `${state.name} offers state-level tax credits that complement federal programs. Our guide covers what ${state.abbr} residents qualify for in 2026.`,
                icon: '📋',
              },
              {
                title: 'Home Warranty Plans',
                text: `Home warranty plans in ${state.name} range from $300–$700/year. We compare coverage and pricing for the top providers serving ${state.abbr}.`,
                icon: '🏠',
              },
              {
                title: `Travel Deals from ${state.abbr}`,
                text: `Find the best flight deals out of ${state.name} airports. Alert services and booking timing strategies that save ${state.abbr} travelers 30–50%.`,
                icon: '✈️',
              },
            ].map((item) => (
              <div key={item.title} className="bg-site-bg border border-border rounded-xl p-5">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-primary-dark mb-2">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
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

      {/* CTA */}
      <section className="py-12 px-4 bg-primary-dark text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold mb-3">
            Find Your Best Savings in {state.name}
          </h2>
          <p className="text-gray-300 mb-6">
            Get a free personalized savings report for {state.name} residents — covering insurance, home services, health, and more.
          </p>
          <Link
            href="/offers/free-savings-assessment"
            className="inline-block bg-cta hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Get My Free {state.name} Savings Report →
          </Link>
        </div>
      </section>
    </>
  )
}
