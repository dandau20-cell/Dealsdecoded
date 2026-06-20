/**
 * NOTE: This [category] directory conflicts with [state] at the same route level.
 * Next.js App Router does not allow two different dynamic segment names here.
 *
 * ACTION REQUIRED — delete this folder from your Mac Terminal:
 *   rm -rf ~/Desktop/DealsDecoded/src/app/\[category\]
 *
 * Real state pages: /states/[state]/page.tsx  (handles /states/alabama etc)
 * Real category pages: /categories/[category]/page.tsx (handles /categories/home etc)
 */

import { notFound } from 'next/navigation'

interface PageProps {
  params: { category: string }
}

export function generateStaticParams() {
  return []
}

export default function CategoryRootPage(_props: PageProps) {
  notFound()
}
