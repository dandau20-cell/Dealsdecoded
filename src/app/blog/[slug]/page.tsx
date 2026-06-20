import type { Metadata } from 'next'
import Link from 'next/link'
import EmailCapture from '@/components/EmailCapture'
import { blogPosts, getBlogPostBySlug } from '@/lib/blog-data'
import { notFound } from 'next/navigation'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug)
  if (!post) return { title: 'Not Found' }

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author }],
    alternates: {
      canonical: `https://www.dealsdecoded.com/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'DealsDecoded',
      url: 'https://www.dealsdecoded.com',
    },
    datePublished: post.date,
    url: `https://www.dealsdecoded.com/blog/${post.slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-border py-3 px-4">
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-primary-accent transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary-accent transition-colors">Guides</Link>
            <span>/</span>
            <span className="text-primary-dark font-medium truncate">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <section className="bg-primary-dark text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-bold text-primary-accent uppercase tracking-wide">{post.category}</span>
            <span className="text-gray-500 text-xs">•</span>
            <span className="text-xs text-gray-400">{post.readTime}</span>
            <span className="text-gray-500 text-xs">•</span>
            <span className="text-xs text-gray-400">
              {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl">{post.description}</p>
          <div className="mt-5 text-xs text-gray-500">
            By <span className="text-gray-300">{post.author}</span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <article
                className="prose-deals space-y-1 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-primary-dark [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-primary-dark [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:text-site-text [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-4 [&_ul]:text-site-text [&_li]:mb-1"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <EmailCapture
                  title="Get Your Free Savings Report"
                  subtitle="Personalized savings opportunities delivered to your inbox."
                  buttonText="Get Free Report →"
                  context={`blog-sidebar-${post.slug}`}
                />

                <div className="mt-6 bg-site-bg border border-border rounded-xl p-5">
                  <h3 className="font-bold text-primary-dark mb-3">More Guides</h3>
                  <div className="flex flex-col gap-3">
                    <Link href="/blog" className="text-sm text-primary-accent hover:underline">
                      View All Savings Guides →
                    </Link>
                    <Link href="/offers/free-savings-assessment" className="text-sm text-primary-accent hover:underline">
                      Free Savings Assessment →
                    </Link>
                    <Link href="/categories/insurance" className="text-sm text-primary-accent hover:underline">
                      Insurance Deals →
                    </Link>
                    <Link href="/categories/home" className="text-sm text-primary-accent hover:underline">
                      Home Savings Deals →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
