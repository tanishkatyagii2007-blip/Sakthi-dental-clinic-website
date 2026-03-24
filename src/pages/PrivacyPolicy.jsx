import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-4xl bg-white p-8 md:p-16 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Privacy Policy</h1>
        <p className="text-gray-500 mb-8 pb-6 border-b border-gray-100">
          Last Updated: March 2026 | Sakthi Dental Clinic, Hosur
        </p>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          {/* 1. Introduction */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>
              Sakthi Dental Clinic operates the website sakthidentalclinic.in. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
            </p>
          </section>

          {/* 2. Data Collection */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Information Collection and Use</h2>
            <p className="mb-4">We collect several different types of information for various purposes to provide and improve our Service to you:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li><b>Personal Data:</b> While using our Service (like fixing an appointment), we may ask you to provide us with certain personally identifiable information such as Name, Email address, and Phone number.</li>
              <li><b>Usage Data:</b> We may also collect information on how the Service is accessed and used.</li>
            </ul>
          </section>

          {/* 3. Security of Data */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Security of Data</h2>
            <p>
              The security of your data is important to us. We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information.
            </p>
          </section>

          {/* 4. Children's Privacy (COPPA) */}
          <section className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-600">
            <h2 className="text-xl font-bold text-blue-900 mb-3">4. Children's Privacy</h2>
            <p className="text-sm">
              Our Service does not address anyone under the age of 13 ("Children") without parental consent. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with Personal Data, please contact us.
            </p>
          </section>

          {/* 5. Cookies */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Cookies and Tracking</h2>
            <p>
              We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </p>
          </section>

          {/* 6. Contact Section in Privacy Policy */}
          <section className="pt-8 border-t border-gray-100 text-sm text-gray-500">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us:</p>
            <p className="mt-2">📍 B2/8, SBM Layout, Anthivadi, Hosur, TN 635109</p>
            <p>📧 info@sakthidentalclinic.in</p>
          </section>
        </div>

        <div className="mt-12 text-center text-xs text-gray-400 italic">
          Consistent with Shadow Fox Intern Project Guidelines.
        </div>
      </div>
    </div>
  );
}