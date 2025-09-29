import Header from "../components/Header";
import Footer from "../components/Footer";
import React, { useState, useEffect } from "react";
export default function NewsPage() {

      useEffect(() => {
    // Smooth scroll to top when page loads
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  
  return (
   <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
    
      <Header />
      <h1 className="text-3xl font-bold text-rracBlue mb-6">News & Media</h1>
      <p className="text-rracBlack mb-8">
        Stay updated with our latest press releases, corporate news, and events.
      </p>

      <div className="space-y-6">
        <div className="p-6 bg-white shadow rounded">
          <h3 className="font-bold text-rracBlue">Press Release Title</h3>
          <p className="text-sm text-rracBlack mt-2">
            Short description of the announcement.
          </p>
        </div>
      </div>
        <Footer />
    </div>
  );
}
