import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'Savings Guides — DealsDecoded',
  description: 'In-depth, research-backed savings guides covering home, finance, health, insurance, auto, and travel. Written by the DealsDecoded Editorial Team.',
  alternates: {
    canonical: 'https://www.dealsdecoded.com/blog',
  },
}

export default function BlogPage() {
  return (
    <>
      <section className="bg-primary-dark text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Savings <span className="text-cta">Guides</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Research-backed guides on how to save more across every major spending category. Honest, practical, and updated for 2026.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-site-bg">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-card-bg border border-border rounded-xl p-6 hover:border-primary-accent hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold text-primary-accent uppercase tracking-wide">{post.category}</span>
                  <span className="text-xs text-muted">{post.readTime}</span>
                  <span className="text-xs text-muted">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <h2 className="text-xl font-bold text-primary-dark mb-3 group-hover:text-primary-accent transition-colors">
                  {post.title}
                </h2>
                <p className="text-muted leading-relaxed mb-4">{post.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">By {post.author}</span>
                  <span className="text-primary-accent text-sm font-semibold group-hover:underline">Read Guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
