import PageHero from "@/components/PageHero";

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero title="Terms of Service" subtitle="Please read these terms carefully before using our services." />
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <p className="text-sm text-gray-500 mb-8">Last updated: March 1, 2026</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-600 mb-4">
            By accessing and using the Citron Sports Management Group website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Services</h2>
          <p className="text-gray-600 mb-4">
            Citron Sports Management Group provides football agency services including but not limited to: player representation, contract negotiation, transfer management, career planning, brand management, and legal advisory services. The specific terms of engagement for these services are detailed in individual client agreements.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Website Use</h2>
          <p className="text-gray-600 mb-4">You agree to use our website only for lawful purposes and in accordance with these Terms. You agree not to:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 mb-4">
            <li>Use the website in any way that violates applicable laws or regulations</li>
            <li>Attempt to gain unauthorized access to our systems or data</li>
            <li>Use any automated systems to access the website without permission</li>
            <li>Reproduce, distribute, or commercially exploit any content from the website</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Intellectual Property</h2>
          <p className="text-gray-600 mb-4">
            All content on this website, including text, graphics, logos, images, and software, is the property of Citron Sports Management Group or its content suppliers and is protected by international copyright and intellectual property laws.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Client Agreements</h2>
          <p className="text-gray-600 mb-4">
            Representation of players by Citron Sports Management Group is governed by separate, detailed client agreements. These Terms of Service apply to general website usage and do not replace any specific contractual agreements between Citron Sports Management Group and its clients.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Limitation of Liability</h2>
          <p className="text-gray-600 mb-4">
            Citron Sports Management Group shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our website or services, except where required by applicable law.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Governing Law</h2>
          <p className="text-gray-600 mb-4">
            These Terms shall be governed by and construed in accordance with the laws of France. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts of Paris, France.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">8. Changes to Terms</h2>
          <p className="text-gray-600 mb-4">
            We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the website. Continued use of the website after changes constitutes acceptance of the revised Terms.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">9. Contact</h2>
          <p className="text-gray-600 mb-4">
            For questions about these Terms of Service, please contact us at: <strong>legal@citronsportsgroup.com</strong>
          </p>
        </div>
      </section>
    </>
  );
}
