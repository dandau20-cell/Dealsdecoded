import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — DealsDecoded',
  description: 'Terms of Service for DealsDecoded.com, a property of Media Stock LLC.',
  alternates: {
    canonical: 'https://www.dealsdecoded.com/terms',
  },
}

export default function TermsPage() {
  return (
    <>
      <section className="bg-primary-dark text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Terms of Service</h1>
          <p className="text-gray-300 mt-2">Last updated: January 1, 2026</p>
        </div>
      </section>

      <section className="py-12 px-4 bg-site-bg">
        <div className="max-w-4xl mx-auto space-y-8 text-site-text">

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">1. Acceptance of Terms</h2>
            <p className="leading-relaxed">By accessing or using DealsDecoded.com (the &quot;Site&quot;), operated by Media Stock LLC dba DealsDecoded (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use the Site.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">2. Use of the Site</h2>
            <p className="leading-relaxed mb-3">You agree to use the Site only for lawful purposes and in a manner consistent with these Terms. You agree not to:</p>
            <ul className="list-disc list-inside space-y-2 text-muted">
              <li>Use the Site in any way that violates applicable federal, state, local, or international law or regulation</li>
              <li>Transmit any unsolicited or unauthorized advertising or promotional material</li>
              <li>Attempt to gain unauthorized access to any portion of the Site or its related systems</li>
              <li>Engage in any conduct that restricts or inhibits any person&apos;s use of the Site</li>
              <li>Use automated tools to scrape, crawl, or extract data from the Site without permission</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">3. Informational Purpose Only</h2>
            <p className="leading-relaxed">The content on this Site is provided for general informational purposes only. It is not intended as financial, legal, medical, or professional advice. You should consult a qualified professional before making any financial or other decisions based on information found on this Site. We make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information on the Site.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">4. Affiliate Disclosure</h2>
            <p className="leading-relaxed">DealsDecoded participates in affiliate marketing programs. This means we may earn commissions when you click on links to products or services and make a purchase. These commissions help support our editorial operations. Our affiliate relationships do not influence our editorial recommendations. We only recommend products and services we believe are genuinely valuable to our readers.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">5. Intellectual Property</h2>
            <p className="leading-relaxed">The Site and its original content, features, and functionality are owned by Media Stock LLC and are protected by United States and international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works of our content without express written permission.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">6. Third-Party Links</h2>
            <p className="leading-relaxed">Our Site may contain links to third-party websites. These links are provided for your convenience. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them. Inclusion of any link does not imply our endorsement of the linked site.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">7. Disclaimer of Warranties</h2>
            <p className="leading-relaxed">THE SITE IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">8. Limitation of Liability</h2>
            <p className="leading-relaxed">TO THE MAXIMUM EXTENT PERMITTED BY LAW, MEDIA STOCK LLC SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE SITE OR THESE TERMS, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">9. Governing Law</h2>
            <p className="leading-relaxed">These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in New Castle County, Delaware.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-3">10. Changes to Terms</h2>
            <p className="leading-relaxed">We reserve the right to modify these Terms at any time. We will notify you of significant changes by posting the updated Terms on this page with a new effective date. Your continued use of the Site after any changes constitutes acceptance of the new Terms.</p>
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
