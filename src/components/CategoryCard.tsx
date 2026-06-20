import Link from 'next/link'
import { Category } from '@/lib/categories-data'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group block bg-card-bg border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary-accent transition-all duration-200"
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl flex-shrink-0">{category.icon}</div>
        <div>
          <h3 className="text-lg font-bold text-primary-dark group-hover:text-primary-accent transition-colors mb-2">
            {category.name}
          </h3>
          <p className="text-sm text-muted leading-relaxed line-clamp-3">{category.description}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm font-semibold text-primary-accent">
        <span>Explore Deals →</span>
      </div>
    </Link>
  )
}
