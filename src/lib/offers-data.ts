export interface Offer {
  title: string
  slug: string
  headline: string
  subheadline: string
  benefits: string[]
  category: string
}

export const offers: Offer[] = [
  {
    title: 'Free Savings Assessment',
    slug: 'free-savings-assessment',
    headline: 'Discover How Much You Could Save This Year',
    subheadline:
      'Get a personalized savings assessment across home services, insurance, financial products, and more — completely free, no obligation.',
    benefits: [
      'Personalized savings estimate based on your ZIP code and profile',
      'Comparison of top-rated providers in your area',
      'No hard credit pull or commitment required',
      'Results delivered within 24 hours',
      'Expert guidance on next steps to maximize savings',
    ],
    category: 'General',
  },
]
