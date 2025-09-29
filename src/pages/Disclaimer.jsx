import React from "react";

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-rracBlue mb-6">
          Disclaimer
        </h1>
        <p className="text-gray-600 mb-8">
          The information provided on RRAC Healthcare’s website is for general
          informational purposes only. While we strive for accuracy, we make no
          guarantees regarding completeness, reliability, or accuracy.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          1. Medical Disclaimer
        </h2>
        <p className="text-gray-600 mb-6">
          Our content is not intended to substitute for professional medical
          advice, diagnosis, or treatment. Always consult a qualified healthcare
          provider for any medical concerns.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          2. External Links
        </h2>
        <p className="text-gray-600 mb-6">
          Our website may contain links to third-party websites. RRAC Healthcare
          is not responsible for the content or practices of external sites.
        </p>

        <h2 className="text-xl font-semibold text-rracGold mb-3">
          3. Liability
        </h2>
        <p className="text-gray-600">
          RRAC Healthcare shall not be held liable for any damages arising from
          the use of information provided on this website.
        </p>
      </div>
    </div>
  );
}
