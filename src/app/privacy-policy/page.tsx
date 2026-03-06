import PageHero from "@/components/PageHero";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="How we collect, use, and protect your personal information." />
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <p className="text-sm text-gray-500 mb-8">Last updated: March 1, 2026</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Introduction</h2>
          <p className="text-gray-600 mb-4">
            Citron Sports Management Group (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting the privacy of our clients, partners, and website visitors. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage with our services.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Information We Collect</h2>
          <p className="text-gray-600 mb-4">We may collect the following types of information:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 mb-4">
            <li><strong>Personal Information:</strong> Name, email address, phone number, date of birth, nationality, and other information you provide through forms or correspondence.</li>
            <li><strong>Professional Information:</strong> Playing position, current club, career history, and performance statistics for player representation purposes.</li>
            <li><strong>Usage Data:</strong> Information about how you use our website, including IP address, browser type, pages visited, and time spent on pages.</li>
            <li><strong>Cookies:</strong> We use cookies and similar technologies to enhance your browsing experience. See our Cookie Policy for more details.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. How We Use Your Information</h2>
          <p className="text-gray-600 mb-4">We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 mb-4">
            <li>Provide and maintain our player representation and agency services</li>
            <li>Process inquiries and communicate with you about our services</li>
            <li>Facilitate contract negotiations and transfer processes</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations and regulations</li>
            <li>Send you marketing communications (with your consent)</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Data Sharing</h2>
          <p className="text-gray-600 mb-4">
            We may share your information with clubs, leagues, and football governing bodies as necessary for player representation. We do not sell your personal information to third parties. We may share data with trusted service providers who assist in operating our website and business.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Data Security</h2>
          <p className="text-gray-600 mb-4">
            We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Your Rights</h2>
          <p className="text-gray-600 mb-4">Under applicable data protection laws, you have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 mb-4">
            <li>Access and receive a copy of your personal data</li>
            <li>Rectify inaccurate personal data</li>
            <li>Request deletion of your personal data</li>
            <li>Object to or restrict processing of your data</li>
            <li>Data portability</li>
            <li>Withdraw consent at any time</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">7. Contact Us</h2>
          <p className="text-gray-600 mb-4">
            For any questions about this Privacy Policy or to exercise your rights, please contact us at: <strong>privacy@citronsportsgroup.com</strong>
          </p>
        </div>
      </section>
    </>
  );
}
