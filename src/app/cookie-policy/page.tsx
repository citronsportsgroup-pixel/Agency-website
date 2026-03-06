import PageHero from "@/components/PageHero";

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero title="Cookie Policy" subtitle="How we use cookies and similar technologies on our website." />
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <p className="text-sm text-gray-500 mb-8">Last updated: March 1, 2026</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. What Are Cookies?</h2>
          <p className="text-gray-600 mb-4">
            Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Cookies</h2>
          <p className="text-gray-600 mb-4">Citron Sports Management Group uses cookies for the following purposes:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 mb-4">
            <li><strong>Essential Cookies:</strong> Required for the website to function properly, including navigation and access to secure areas.</li>
            <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our website by collecting anonymous information.</li>
            <li><strong>Functionality Cookies:</strong> Remember your preferences and settings to enhance your experience.</li>
            <li><strong>Analytics Cookies:</strong> Allow us to track visitor numbers and traffic sources to measure and improve site performance.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Types of Cookies We Use</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Cookie Type</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Purpose</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Duration</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm">Essential</td>
                  <td className="py-3 px-4 text-sm">Site functionality</td>
                  <td className="py-3 px-4 text-sm">Session</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm">Performance</td>
                  <td className="py-3 px-4 text-sm">Site analytics</td>
                  <td className="py-3 px-4 text-sm">1 year</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm">Functionality</td>
                  <td className="py-3 px-4 text-sm">User preferences</td>
                  <td className="py-3 px-4 text-sm">6 months</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm">Analytics</td>
                  <td className="py-3 px-4 text-sm">Traffic measurement</td>
                  <td className="py-3 px-4 text-sm">2 years</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Managing Cookies</h2>
          <p className="text-gray-600 mb-4">
            You can control and manage cookies through your browser settings. Most browsers allow you to refuse cookies, delete existing cookies, or be notified when a cookie is set. Please note that disabling certain cookies may affect the functionality of our website.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Third-Party Cookies</h2>
          <p className="text-gray-600 mb-4">
            Some cookies on our website are set by third-party services that appear on our pages, such as analytics providers and social media platforms. We do not control these third-party cookies and recommend reviewing the relevant third-party privacy policies.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Updates to This Policy</h2>
          <p className="text-gray-600 mb-4">
            We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Contact Us</h2>
          <p className="text-gray-600 mb-4">
            If you have any questions about our use of cookies, please contact us at: <strong>privacy@citronsportsgroup.com</strong>
          </p>
        </div>
      </section>
    </>
  );
}
