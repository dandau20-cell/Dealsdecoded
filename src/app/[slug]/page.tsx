/**
 * This [slug] directory was created accidentally and conflicts with [state] and [category].
 * ACTION REQUIRED — delete from your Mac Terminal:
 *   rm -rf ~/Desktop/DealsDecoded/src/app/\[slug\]
 *   rm -rf ~/Desktop/DealsDecoded/src/app/\[category\]
 */
import { notFound } from 'next/navigation'
export function generateStaticParams() { return [] }
export default function SlugPage() { notFound() }
