import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/offers/'],
      },
    ],
    sitemap: 'https://www.dealsdecoded.com/sitemap.xml',
  }
}
