export interface Deal {
  title: string
  description: string
  savings: string
  tag: string
}

export interface Category {
  slug: string
  name: string
  description: string
  icon: string
  heroText: string
  deals: Deal[]
}

export const categories: Category[] = [
  {
    slug: 'home',
    name: 'Home',
    description: 'Save on home services, utilities, maintenance, and improvement projects.',
    icon: '🏠',
    heroText: 'Discover how to cut your home expenses without cutting corners. From energy bills to lawn care, we find the deals that actually save you money.',
    deals: [
      {
        title: 'Home Security Systems',
        description: 'Compare top-rated security providers and save up to 40% on monitoring fees when you switch or negotiate your current contract.',
        savings: 'Up to $400/year',
        tag: 'Popular',
      },
      {
        title: 'Home Warranty Plans',
        description: 'Find the right home warranty that covers your appliances and systems at a price that makes sense for your budget.',
        savings: 'Save $200-600',
        tag: 'Editor\'s Pick',
      },
      {
        title: 'Internet & Cable Bundles',
        description: 'Stop overpaying for internet. Use our guide to negotiate your bill down or find a better provider in your area.',
        savings: 'Up to $720/year',
        tag: 'High Value',
      },
      {
        title: 'Lawn & Landscaping Services',
        description: 'Get multiple quotes from local lawn care providers and access seasonal promotions to keep your yard pristine for less.',
        savings: 'Save 25-35%',
        tag: 'Seasonal',
      },
      {
        title: 'HVAC Maintenance Plans',
        description: 'Annual HVAC tune-up plans that prevent costly breakdowns and can cut your energy bills by 15% or more.',
        savings: 'Save $150-300/year',
        tag: 'Year-Round',
      },
      {
        title: 'Solar Panel Incentives',
        description: 'Federal tax credits plus state incentives can slash the cost of solar installation. Our guide breaks down what you qualify for.',
        savings: 'Up to 30% tax credit',
        tag: 'Big Savings',
      },
    ],
  },
  {
    slug: 'finance',
    name: 'Finance',
    description: 'Maximize your money with better rates, lower fees, and smarter financial products.',
    icon: '💰',
    heroText: 'Your bank may be costing you thousands per year in hidden fees and low rates. Discover how to put that money back in your pocket.',
    deals: [
      {
        title: 'High-Yield Savings Accounts',
        description: 'Move your money from a traditional savings account earning 0.01% to a high-yield account earning 4-5% APY.',
        savings: 'Up to $1,200/year on $25K',
        tag: 'Must-Have',
      },
      {
        title: 'Balance Transfer Credit Cards',
        description: '0% APR balance transfer offers can save you hundreds to thousands in interest while you pay down existing debt.',
        savings: 'Varies by balance',
        tag: 'Debt Relief',
      },
      {
        title: 'Cash Back Credit Cards',
        description: 'Earn 2-5% cash back on every purchase. The right card matched to your spending habits can pay you hundreds per year.',
        savings: '$400-800/year average',
        tag: 'Popular',
      },
      {
        title: 'Personal Loan Refinancing',
        description: 'If your credit has improved, refinancing personal loans could drop your rate significantly and save you money monthly.',
        savings: 'Depends on balance/rate',
        tag: 'Rate Saver',
      },
      {
        title: 'No-Fee Checking Accounts',
        description: 'Stop paying $10-20/month in checking fees. We review the best free checking accounts with great mobile banking features.',
        savings: '$120-240/year',
        tag: 'Quick Win',
      },
      {
        title: 'Tax Filing Software',
        description: 'Many Americans overpay for tax filing. We compare free and paid options to find the best value for your situation.',
        savings: '$50-150/season',
        tag: 'Seasonal',
      },
    ],
  },
  {
    slug: 'health',
    name: 'Health',
    description: 'Cut healthcare costs without cutting coverage — prescriptions, plans, and wellness savings.',
    icon: '🏥',
    heroText: 'Healthcare costs are rising, but there are proven ways to reduce what you pay. From prescription discounts to the right insurance plan, we decode the savings.',
    deals: [
      {
        title: 'Prescription Discount Cards',
        description: 'Free discount cards like GoodRx can cut prescription costs by 70-80% at major pharmacies — no insurance needed.',
        savings: 'Up to 80% off Rx',
        tag: 'Free Tool',
      },
      {
        title: 'Telehealth Memberships',
        description: 'Access doctors 24/7 from your phone for $0-20 per visit with telehealth plans — far cheaper than urgent care.',
        savings: '$100-300 per visit',
        tag: 'Convenience',
      },
      {
        title: 'HSA-Compatible Health Plans',
        description: 'Pairing an HSA with a high-deductible health plan lets you pay medical expenses with pre-tax dollars, saving 20-35%.',
        savings: '20-35% on medical costs',
        tag: 'Tax Advantage',
      },
      {
        title: 'Dental Savings Plans',
        description: 'Not dental insurance — dental savings plans charge a flat annual fee for discounts of 10-60% on dental procedures.',
        savings: 'Up to 60% on dentistry',
        tag: 'No Insurance Needed',
      },
      {
        title: 'Gym & Fitness Discounts',
        description: 'Many health plans include free or discounted gym memberships through programs like SilverSneakers or Blue365.',
        savings: '$300-600/year',
        tag: 'Wellness',
      },
      {
        title: 'Medicare Supplement Plans',
        description: 'Compare Medigap plans in your area to find one that covers your gaps at the lowest available premium.',
        savings: 'Varies by plan',
        tag: 'Seniors',
      },
    ],
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    description: 'Get the coverage you need at a price you deserve — auto, home, life, and health.',
    icon: '🛡️',
    heroText: 'Most people are overpaying for insurance. A 15-minute comparison can save you $500-1,500 per year — and you never have to sacrifice coverage.',
    deals: [
      {
        title: 'Auto Insurance Comparison',
        description: 'Comparing auto insurance quotes can save the average driver $700/year. Our guide shows you exactly what to compare.',
        savings: 'Average $700/year savings',
        tag: 'Most Popular',
      },
      {
        title: 'Home Insurance Rates',
        description: 'Loyalty doesn\'t pay with home insurance. Shopping your policy every 1-2 years can yield significant savings.',
        savings: '$300-500/year',
        tag: 'Easy Win',
      },
      {
        title: 'Term Life Insurance',
        description: 'Lock in affordable term life insurance rates before premiums rise. Rates are at historic lows for healthy applicants.',
        savings: 'Significant long-term savings',
        tag: 'Protect Family',
      },
      {
        title: 'Medicare Advantage Plans',
        description: 'Compare Medicare Advantage plans during open enrollment to find one that covers your doctors at the lowest cost.',
        savings: 'Up to $3,000/year',
        tag: 'Seniors',
      },
      {
        title: 'Renters Insurance',
        description: 'Renters insurance costs as little as $10-15/month and protects thousands in personal belongings. Many renters are uninsured.',
        savings: 'Protection for $120-180/year',
        tag: 'Underused',
      },
      {
        title: 'Business Insurance Bundles',
        description: 'Bundle your business liability, property, and workers\' comp for significant multi-policy discounts.',
        savings: 'Up to 25% bundle discount',
        tag: 'Business Owners',
      },
    ],
  },
  {
    slug: 'auto',
    name: 'Auto',
    description: 'Save on car ownership — insurance, maintenance, financing, and buying strategies.',
    icon: '🚗',
    heroText: 'Car ownership is expensive, but most of those costs are negotiable. Our auto savings guides help you cut the cost of buying, owning, and insuring your vehicle.',
    deals: [
      {
        title: 'Auto Loan Refinancing',
        description: 'If rates have dropped or your credit improved, refinancing your auto loan could save you $50-200/month.',
        savings: '$600-2,400/year',
        tag: 'High Impact',
      },
      {
        title: 'Extended Warranty Alternatives',
        description: 'Skip the dealership extended warranty and find better coverage at a fraction of the cost through third-party providers.',
        savings: 'Save $500-2,000',
        tag: 'Smart Buy',
      },
      {
        title: 'Car Maintenance Savings',
        description: 'Learn when to go to the dealer vs. an independent shop, and which maintenance tasks you can safely DIY.',
        savings: '$300-700/year',
        tag: 'Ongoing Savings',
      },
      {
        title: 'Gas Rewards Programs',
        description: 'Stack gas station apps, credit card rewards, and warehouse club memberships to cut your fuel costs significantly.',
        savings: '5-25 cents per gallon',
        tag: 'Daily Savings',
      },
      {
        title: 'Car Buying Negotiation Guide',
        description: 'The right negotiating tactics can save you $1,500-5,000 on a new or used car. Know the numbers before you walk in.',
        savings: '$1,500-5,000 per purchase',
        tag: 'Big Deal',
      },
      {
        title: 'Roadside Assistance Plans',
        description: 'Compare AAA vs. credit card coverage vs. standalone plans to find the best roadside protection for your needs.',
        savings: '$50-150/year vs. dealer plans',
        tag: 'Safety',
      },
    ],
  },
  {
    slug: 'travel',
    name: 'Travel',
    description: 'Travel smarter and cheaper — flights, hotels, credit card rewards, and booking strategies.',
    icon: '✈️',
    heroText: 'You don\'t need to be a travel hacker to save big on trips. Our guides break down the proven strategies that cut travel costs without cutting experiences.',
    deals: [
      {
        title: 'Travel Rewards Credit Cards',
        description: 'The right travel card can earn you free flights and hotels worth $1,000-2,000/year just from everyday spending.',
        savings: '$1,000-2,000/year in rewards',
        tag: 'Must-Have',
      },
      {
        title: 'Flight Deal Alerts',
        description: 'Sign up for fare alert services to get notified when prices drop on routes you want to fly — sometimes 40-70% off.',
        savings: '40-70% off peak fares',
        tag: 'Timing Is Everything',
      },
      {
        title: 'Hotel Loyalty Programs',
        description: 'Pick one hotel chain and be loyal. Free nights, room upgrades, and member rates add up to significant savings.',
        savings: '10-25% off base rates',
        tag: 'Consistent Saver',
      },
      {
        title: 'Car Rental Discount Codes',
        description: 'Stack corporate codes, membership discounts, and credit card benefits to pay 30-50% less on car rentals.',
        savings: '30-50% off list price',
        tag: 'Stackable',
      },
      {
        title: 'Travel Insurance Comparison',
        description: 'Your credit card may already include travel insurance. Compare what you have before paying for a standalone policy.',
        savings: '$50-300 per trip',
        tag: 'Often Overlooked',
      },
      {
        title: 'Global Entry & TSA PreCheck',
        description: 'Many credit cards reimburse the fee for Global Entry ($100) and TSA PreCheck ($85), making it essentially free.',
        savings: '$85-100 value',
        tag: 'Convenience & Savings',
      },
    ],
  },
]

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
