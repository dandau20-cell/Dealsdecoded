import Link from 'next/link'
import { BlogPost } from '@/lib/blog-data'

interface BlogCardProps {
  post: BlogPost
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block bg-card-bg border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200"
    >
      <div className="bg-primary-accent h-2 w-full" />
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="bg-primary-accent/10 text-primary-accent text-xs font-semibold px-2 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-xs text-muted">{post.readTime}</span>
        </div>
        <h3 className="text-lg font-bold text-primary-dark group-hover:text-primary-accent transition-colors mb-2 leading-snug">
          {post.title}
        </h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-4">{post.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">{formattedDate}</span>
          <span className="text-sm font-semibold text-primary-accent flex items-center gap-1">
            Read More →
          </span>
        </div>
      </div>
    </Link>
  )
}
