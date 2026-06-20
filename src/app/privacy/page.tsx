import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — DealsDecoded',
  description: 'Privacy Policy for DealsDecoded.com, a property of Media Stock LLC.',
  alternates: {
    canonical: 'https://www.dealsdecoded.com/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-primary-dark text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Privacy Policy</h1>
          <p className="text-gray-300 mt-2">Last updated: January 1, 2026</p>
        </div>
      </section>

      <section className="py-12 px-4 bg-site-bg">
        <div className="max-w-4xl mx-auto space-y-8 text-site-text">

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">1. Introduction</h2>
            <p className="leading-relaxed">Media Stock LLC dba DealsDecoded (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the website DealsDecoded.com (the &quot;Site&quot;). This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our Site. Please read this policy carefully. If you disagree with its terms, please discontinue use of the Site.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">2. Information We Collect</h2>
            <p className="leading-relaxed mb-3">We may collect information about you in a variety of ways:</p>
            <ul className="list-disc list-inside space-y-2 text-muted">
              <li><strong className="text-site-text">Personal Data:</strong> Name, email address, ZIP code, and other contact or identifying information you voluntarily provide when completing forms on our Site.</li>
              <li><strong className="text-site-text">Usage Data:</strong> Information about how you interact with our Site, including your IP address, browser type, pages visited, time spent on pages, and referring URLs.</li>
              <li><strong className="text-site-text">Cookie Data:</strong> We use cookies and similar tracking technologies to collect information about your browsing activity. See Section 6 for more details.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">3. How We Use Your Information</h2>
            <p className="leading-relaxed mb-3">We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 text-muted">
              <li>Provide, operate, and improve our Site and services</li>
              <li>Send you requested information, newsletters, or marketing communications (with your consent)</li>
              <li>Personalize your experience and deliver content relevant to your interests</li>
              <li>Analyze Site usage to understand and improve our editorial content</li>
              <li>Comply with applicable laws and regulations</li>
              <li>Prevent fraudulent or unauthorized use of the Site</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">4. Sharing Your Information</h2>
            <p className="leading-relaxed mb-3">We may share your information with:</p>
            <ul className="list-disc list-inside space-y-2 text-muted">
              <li><strong className="text-site-text">Service Providers:</strong> Third-party vendors who assist us in operating the Site, including email service providers, analytics platforms, and advertising networks.</li>
              <li><strong className="text-site-text">Marketing Partners:</strong> With your consent, we may share your information with partner companies who may offer products or services relevant to your interests.</li>
              <li><strong className="text-site-text">Legal Requirements:</strong> If required by law, or to protect the rights, property, or safety of our Company, users, or others.</li>
              <li><strong className="text-site-text">Business Transfers:</strong> In connection with a merger, acquisition, or sale of all or a portion of our assets.</li>
            </ul>
            <p className="leading-relaxed mt-3">We do not sell your personal data to third parties for their own marketing purposes without your explicit consent.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">5. Your Rights and Choices</h2>
            <p className="leading-relaxed mb-3">You may have the following rights regarding your personal information:</p>
            <ul className="list-disc list-inside space-y-2 text-muted">
              <li><strong className="text-site-text">Opt-Out of Marketing:</strong> You can unsubscribe from marketing emails at any time using the unsubscribe link in our emails.</li>
              <li><strong className="text-site-text">Access and Correction:</strong> You may request access to or correction of the personal data we hold about you by contacting us.</li>
              <li><strong className="text-site-text">Deletion:</strong> You may request that we delete your personal data, subject to certain legal obligations.</li>
              <li><strong className="text-site-text">California Residents:</strong> California residents have additional rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect and the right to opt out of the sale of personal information.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">6. Cookies and Tracking Technologies</h2>
            <p className="leading-relaxed">We use cookies, web beacons, and similar technologies to collect information about your interactions with our Site and to improve your experience. We use Google Analytics to understand how visitors interact with our Site. We also use Google Tag Manager to manage our tracking and advertising pixels. You can control cookie settings through your browser settings or opt out of Google Analytics using the Google Analytics Opt-Out Browser Add-on.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">7. Third-Party Links</h2>
            <p className="leading-relaxed">Our Site may contain links to third-party websites. We are not responsible for the privacy practices of those sites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">8. Data Security</h2>
            <p className="leading-relaxed">We implement reasonable administrative, technical, and physical security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">9. Children&apos;s Privacy</h2>
            <p className="leading-relaxed">Our Site is not directed to individuals under the age of 18. We do not knowingly collect personal information from children under 18. If you believe we have inadvertently collected such information, please contact us and we will promptly delete it.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">10. Changes to This Policy</h2>
            <p className="leading-relaxed">We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page with an updated effective date. Your continued use of the Site after such changes constitutes acceptance of the updated policy.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">11. Contact Us</h2>
            <address className="not-italic leading-relaxed text-muted">
              <strong className="text-site-text">Media Stock LLC dba DealsDecoded</strong><br />
              131 Continental Dr Suite 305<br />
              Newark, DE 19713
            </address>
          </div>
        </div>
      </section>
    </>
  )
}
