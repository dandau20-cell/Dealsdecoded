import type { Metadata } from 'next'
import Link from 'next/link'
import EmailCapture from '@/components/EmailCapture'
import { categories, getCategoryBySlug } from '@/lib/categories-data'
import { notFound } from 'next/navigation'

interface PageProps {
  params: { category: string }
}

export async function generateStaticParams() {
  return categories.map((cat) => ({
    category: cat.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const category = getCategoryBySlug(params.category)
  if (!category) return { title: 'Not Found' }

  return {
    title: `${category.name} Deals & Savings — 2026 Guide`,
    description: `Find the best ${category.name.toLowerCase()} deals and savings in 2026. ${category.description} Research-backed guides from DealsDecoded.`,
    alternates: {
      canonical: `https://www.dealsdecoded.com/categories/${category.slug}`,
    },
  }
}

export default function CategoryPage({ params }: PageProps) {
  const category = getCategoryBySlug(params.category)
  if (!category) notFound()

  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-5xl mb-5">{category.icon}</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5">
            <span className="text-cta">{category.name}</span> Deals &amp; Savings
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {category.heroText}
          </p>
        </div>
      </section>

      {/* Deals Grid */}
      <section className="py-16 px-4 bg-site-bg">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-extrabold text-primary-dark mb-8">
            Top {category.name} Savings Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {category.deals.map((deal) => (
              <div
                key={deal.title}
                className="bg-card-bg border border-border rounded-xl p-6 hover:border-primary-accent hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-primary-dark">{deal.title}</h3>
                  <span className="ml-3 flex-shrink-0 text-xs font-bold bg-primary-accent/10 text-primary-accent px-2 py-1 rounded-full">
                    {deal.tag}
                  </span>
                </div>
                <p className="text-muted text-sm leading-relaxed mb-4">{deal.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-cta font-bold text-sm">{deal.savings}</span>
                  <Link
                    href="/offers/free-savings-assessment"
                    className="text-primary-accent text-sm font-semibold hover:underline"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="py-14 px-4 bg-white border-t border-border">
        <div className="max-w-lg mx-auto">
          <EmailCapture
            title={`Get Your Free ${category.name} Savings Report`}
            subtitle={`We'll find the best ${category.name.toLowerCase()} deals available for your location and situation.`}
            buttonText="Get Free Report →"
            context={`category-${category.slug}`}
          />
        </div>
      </section>

      {/* Other Categories */}
      <section className="py-12 px-4 bg-site-bg border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold text-primary-dark mb-6 text-center">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories
              .filter((c) => c.slug !== category.slug)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="flex items-center gap-2 bg-card-bg border border-border text-primary-dark text-sm font-medium px-4 py-2 rounded-full hover:border-primary-accent hover:text-primary-accent transition-colors"
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  )
}
