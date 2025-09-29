import React from "react";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-rracBlue mb-6">
          Cookie Policy
        </h1>
        <p className="text-gray-600 mb-8">
          This Cookie Policy explains how RRAC Healthcare uses cookies and similar
          technologies when you visit our website.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          1. What Are Cookies?
        </h2>
        <p className="text-gray-600 mb-6">
          Cookies are small text files stored on your device when you visit a
          website. They help us enhance user experience and improve our services.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          2. How We Use Cookies
        </h2>
        <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
          <li>To remember user preferences and settings.</li>
          <li>To analyze website traffic and performance.</li>
          <li>To deliver relevant ads and promotions.</li>
        </ul>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          3. Managing Cookies
        </h2>
        <p className="text-gray-600">
          You can manage or disable cookies in your browser settings. However,
          this may affect the functionality of our website.
        </p>
      </div>
    </div>
  );
}
