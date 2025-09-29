import React from "react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-rracBlue mb-6">
          Terms of Service
        </h1>
        <p className="text-gray-600 mb-8">
          By accessing or using RRAC Healthcare’s website and services, you agree
          to comply with and be bound by the following terms and conditions.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          1. Use of Services
        </h2>
        <p className="text-gray-600 mb-6">
          Our services are intended for lawful purposes only. You agree not to use
          them in any way that violates applicable laws or regulations.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          2. Intellectual Property
        </h2>
        <p className="text-gray-600 mb-6">
          All content, logos, and designs are the property of RRAC Healthcare and
          may not be used without prior written consent.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          3. Limitation of Liability
        </h2>
        <p className="text-gray-600 mb-6">
          RRAC Healthcare is not responsible for any damages arising from the use
          or inability to use our services, including but not limited to data loss
          or business interruption.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          4. Changes to Terms
        </h2>
        <p className="text-gray-600">
          We reserve the right to modify these terms at any time. Updates will be
          posted on this page.
        </p>
      </div>
    </div>
  );
}
