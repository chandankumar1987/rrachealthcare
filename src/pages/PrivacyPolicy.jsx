import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10">
        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-rracBlue mb-6">
          Privacy Policy
        </h1>
        <p className="text-gray-600 mb-10">
          At <span className="font-semibold">RRAC Healthcare</span>, your privacy is very
          important to us. This Privacy Policy explains how we collect, use, and protect
          your personal information when you use our services and website.
        </p>

        {/* Section 1 */}
        <h2 className="text-xl font-semibold text-rracGold mb-3">1. Information We Collect</h2>
        <p className="text-gray-600 mb-6">
          We may collect personal details such as your name, email address, phone number,
          billing information, and any other information you provide when you interact with
          our services.
        </p>

        {/* Section 2 */}
        <h2 className="text-xl font-semibold text-rracGold mb-3">2. How We Use Your Information</h2>
        <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
          <li>To provide and improve our healthcare services.</li>
          <li>To process transactions and send confirmations.</li>
          <li>To communicate with you about updates, offers, and support.</li>
          <li>To comply with legal obligations and ensure security.</li>
        </ul>

        {/* Section 3 */}
        <h2 className="text-xl font-semibold text-rracGold mb-3">3. Data Protection</h2>
        <p className="text-gray-600 mb-6">
          We implement strict security measures to protect your personal data from
          unauthorized access, misuse, or disclosure. However, no method of online
          transmission is 100% secure, and we cannot guarantee absolute security.
        </p>

        {/* Section 4 */}
        <h2 className="text-xl font-semibold text-rracGold mb-3">4. Sharing of Information</h2>
        <p className="text-gray-600 mb-6">
          We do not sell, rent, or trade your personal information. We may share data with
          trusted partners to provide services on our behalf, or if required by law.
        </p>

        {/* Section 5 */}
        <h2 className="text-xl font-semibold text-rracGold mb-3">5. Your Rights</h2>
        <p className="text-gray-600 mb-6">
          You have the right to access, update, or request deletion of your personal data.
          You may also opt out of receiving marketing communications at any time.
        </p>

        {/* Section 6 */}
        <h2 className="text-xl font-semibold text-rracGold mb-3">6. Changes to This Policy</h2>
        <p className="text-gray-600 mb-6">
          We may update this Privacy Policy from time to time. Any changes will be posted
          on this page with the updated date.
        </p>

        {/* Contact */}
        <h2 className="text-xl font-semibold text-rracGold mb-3">7. Contact Us</h2>
        <p className="text-gray-600">
          If you have any questions about this Privacy Policy, please contact us at:{" "}
          <span className="font-semibold">support@rrachealthcare.com</span>.
        </p>
      </div>
    </div>
  );
}
