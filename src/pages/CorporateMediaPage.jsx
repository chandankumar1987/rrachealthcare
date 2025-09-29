// import React, { useState } from 'react';
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// const CorporateMediaPage = () => {
//   const [activeTab, setActiveTab] = useState('press-releases');

//   // Sample data for demonstration
//   const pressReleases = [
//     { id: 1, title: 'Company Announces Q3 Financial Results', date: '2023-10-15' },
//     { id: 2, title: 'New Product Line Launch', date: '2023-09-28' },
//     { id: 3, title: 'Partnership with Global Sustainability Organization', date: '2023-09-10' },
//   ];

//   const newsUpdates = [
//     { id: 1, title: 'CEO Interview Featured in Business Today', date: '2023-10-18' },
//     { id: 2, title: 'Company Recognized as Top Employer', date: '2023-10-05' },
//     { id: 3, title: 'Industry Award for Innovation', date: '2023-09-22' },
//   ];

//   const events = [
//     { id: 1, title: 'Annual Shareholders Meeting', date: '2023-11-15', location: 'Virtual' },
//     { id: 2, title: 'Industry Conference Participation', date: '2023-12-05', location: 'New York' },
//     { id: 3, title: 'Product Demonstration Webinar', date: '2023-10-25', location: 'Online' },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-blue-50 to-orange-50">
//       {/* Header */}
//           <Header />
//       <header className="bg-gradient-to-r from-red-700 to-orange-500 text-white py-6 px-4 shadow-lg">
//         <div className="container mx-auto">
//           <h1 className="text-3xl font-bold">Corporate Media & Responsibility Hub</h1>
//           <p className="mt-2">Stay updated with our latest news and initiatives</p>
//         </div>
//       </header>

//       {/* Navigation Tabs */}
//       <nav className="bg-white shadow-md">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-wrap justify-center md:justify-start">
//             {[
//               { id: 'press-releases', label: 'Press Releases' },
//               { id: 'news-updates', label: 'News Updates' },
//               { id: 'media-kit', label: 'Media Kit' },
//               { id: 'events', label: 'Events' },
//               { id: 'investor-relations', label: 'Investor Relations' },
//               { id: 'corporate-responsibility', label: 'Corporate Responsibility' },
//             ].map((tab) => (
//               <button
//                 key={tab.id}
//                 className={`px-4 py-3 font-medium transition-colors duration-200 ${
//                   activeTab === tab.id
//                     ? 'border-b-4 border-blue-600 text-blue-700'
//                     : 'text-gray-600 hover:text-orange-600'
//                 }`}
//                 onClick={() => setActiveTab(tab.id)}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <main className="container mx-auto py-8 px-4">
//         {/* Press Releases Section */}
//         {activeTab === 'press-releases' && (
//           <section>
//             <h2 className="text-2xl font-bold text-red-700 mb-6">Press Releases</h2>
//             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//               {pressReleases.map((release) => (
//                 <div key={release.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
//                   <h3 className="text-xl font-semibold text-blue-800">{release.title}</h3>
//                   <p className="text-gray-600 mt-2">Date: {release.date}</p>
//                   <button className="mt-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
//                     Read More
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* News Updates Section */}
//         {activeTab === 'news-updates' && (
//           <section>
//             <h2 className="text-2xl font-bold text-red-700 mb-6">News Updates</h2>
//             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//               {newsUpdates.map((news) => (
//                 <div key={news.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
//                   <h3 className="text-xl font-semibold text-blue-800">{news.title}</h3>
//                   <p className="text-gray-600 mt-2">Date: {news.date}</p>
//                   <button className="mt-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
//                     Read More
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Media Kit Section */}
//         {activeTab === 'media-kit' && (
//           <section>
//             <h2 className="text-2xl font-bold text-red-700 mb-6">Media Kit</h2>
//             <div className="bg-white rounded-lg shadow-md p-6">
//               <p className="text-gray-700 mb-4">
//                 Access our company logos, brand guidelines, executive bios, and other media resources.
//               </p>
//               <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-6">
//                 {['Company Logo Pack', 'Brand Guidelines', 'Executive Photos', 'Product Images'].map((item, index) => (
//                   <div key={index} className="border border-orange-300 rounded-lg p-4 text-center bg-blue-50">
//                     <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
//                       <svg className="w-8 h-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
//                       </svg>
//                     </div>
//                     <h3 className="font-medium text-blue-800">{item}</h3>
//                     <button className="mt-3 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm rounded hover:from-orange-600 hover:to-red-700 transition-colors">
//                       Download
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Events Section */}
//         {activeTab === 'events' && (
//           <section>
//             <h2 className="text-2xl font-bold text-red-700 mb-6">Upcoming Events</h2>
//             <div className="grid gap-4">
//               {events.map((event) => (
//                 <div key={event.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
//                   <div className="flex items-start">
//                     <div className="bg-red-100 text-red-800 px-4 py-2 rounded-lg mr-4">
//                       <span className="block text-xl font-bold">{event.date.split('-')[2]}</span>
//                       <span className="block text-sm">
//                         {new Date(event.date).toLocaleString('default', { month: 'short' })}
//                       </span>
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold text-blue-800">{event.title}</h3>
//                       <p className="text-gray-600 mt-1">
//                         <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                         </svg>
//                         {event.location}
//                       </p>
//                     </div>
//                   </div>
//                   <button className="mt-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
//                     Register
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Investor Relations Section */}
//         {activeTab === 'investor-relations' && (
//           <section>
//             <h2 className="text-2xl font-bold text-red-700 mb-6">Investor Relations</h2>
//             <div className="bg-white rounded-lg shadow-md p-6">
//               <div className="grid gap-6 md:grid-cols-2">
//                 <div>
//                   <h3 className="text-xl font-semibold text-blue-800 mb-4">Financial Reports</h3>
//                   <ul className="space-y-3">
//                     {['Q3 2023 Earnings Report', 'Q2 2023 Earnings Report', '2022 Annual Report'].map((report, index) => (
//                       <li key={index} className="flex justify-between items-center border-b border-gray-200 pb-2">
//                         <span className="text-gray-700">{report}</span>
//                         <button className="text-sm px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded hover:from-blue-600 hover:to-blue-800 transition-colors">
//                           Download
//                         </button>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-semibold text-blue-800 mb-4">Stock Information</h3>
//                   <div className="bg-gradient-to-r from-blue-100 to-orange-100 p-4 rounded-lg">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="font-medium">Current Price:</span>
//                       <span className="text-xl font-bold text-green-700">$145.67</span>
//                     </div>
//                     <div className="flex justify-between items-center">
//                       <span className="font-medium">Change:</span>
//                       <span className="text-green-700">+2.34%</span>
//                     </div>
//                   </div>
//                   <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
//                     View Detailed Stock Information
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Corporate Responsibility Section */}
//         {activeTab === 'corporate-responsibility' && (
//           <section>
//             <h2 className="text-2xl font-bold text-red-700 mb-6">Corporate Responsibility</h2>
//             <div className="bg-white rounded-lg shadow-md p-6">
//               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//                 {[
//                   { title: 'CSR Initiatives', icon: '🌱', desc: 'Our comprehensive corporate social responsibility programs' },
//                   { title: 'Community Health', icon: '❤️', desc: 'Initiatives focused on improving community health and wellbeing' },
//                   { title: 'Sustainability', icon: '♻️', desc: 'Environmental sustainability efforts and goals' },
//                   { title: 'Ethical Practices', icon: '⚖️', desc: 'Our commitment to ethical business practices' },
//                   { title: 'Partnerships', icon: '🤝', desc: 'Collaborations with organizations for social impact' },
//                 ].map((item, index) => (
//                   <div key={index} className="border border-orange-200 rounded-lg p-5 text-center hover:shadow-md transition-shadow">
//                     <div className="text-4xl mb-3">{item.icon}</div>
//                     <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
//                     <p className="text-gray-600 mb-4">{item.desc}</p>
//                     <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
//                       Learn More
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>
//         )}
//       </main>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default CorporateMediaPage;

import React, { useState, useEffect } from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
const CorporateMediaPage = () => {
  const [activeTab, setActiveTab] = useState('press-releases');
  
  // In your CorporateMediaPage, add IDs to each section

     useEffect(() => {
    // Smooth scroll to top when page loads
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

// Repeat for all other sections
  // Handle hash changes from URL
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash && [
        'press-releases', 'news-updates', 'media-kit', 'events', 
        'investor-relations', 'csr-initiatives', 'community-health', 
        'sustainability', 'ethical-practices', 'partnerships'
      ].includes(hash)) {
        setActiveTab(hash);
      }
    };
    
    // Initial check
    handleHashChange();
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Sample data for demonstration
  const pressReleases = [
    { id: 1, title: 'Company Announces Q3 Financial Results', date: '2023-10-15' },
    { id: 2, title: 'New Product Line Launch', date: '2023-09-28' },
    { id: 3, title: 'Partnership with Global Sustainability Organization', date: '2023-09-10' },
  ];

  const newsUpdates = [
    { id: 1, title: 'CEO Interview Featured in Business Today', date: '2023-10-18' },
    { id: 2, title: 'Company Recognized as Top Employer', date: '2023-10-05' },
    { id: 3, title: 'Industry Award for Innovation', date: '2023-09-22' },
  ];

  const events = [
    { id: 1, title: 'Annual Shareholders Meeting', date: '2023-11-15', location: 'Virtual' },
    { id: 2, title: 'Industry Conference Participation', date: '2023-12-05', location: 'New York' },
    { id: 3, title: 'Product Demonstration Webinar', date: '2023-10-25', location: 'Online' },
  ];

  // Function to handle navigation
  const handleNavigation = (tabId) => {
    setActiveTab(tabId);
    window.location.hash = tabId;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-orange-50 flex flex-col">
      {/* Header */}
        <Header />
      <header className="bg-gradient-to-r from-red-700 to-orange-500 text-white py-6 px-4 shadow-lg">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold">Corporate Media & Responsibility Hub</h1>
          <p className="mt-2">Stay updated with our latest news and initiatives</p>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar Navigation */}
        <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
          {/* News Media */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-red-600 text-red-700">News Media</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => handleNavigation('press-releases')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'press-releases' ? 'text-red-600 font-medium' : 'text-gray-500 hover:text-red-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'press-releases' ? 'bg-red-600' : 'bg-red-300'}`}></span>
                  Press Releases
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('news-updates')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'news-updates' ? 'text-red-600 font-medium' : 'text-gray-500 hover:text-red-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'news-updates' ? 'bg-red-600' : 'bg-red-300'}`}></span>
                  News Updates
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('media-kit')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'media-kit' ? 'text-red-600 font-medium' : 'text-gray-500 hover:text-red-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'media-kit' ? 'bg-red-600' : 'bg-red-300'}`}></span>
                  Media Kit
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('events')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'events' ? 'text-red-600 font-medium' : 'text-gray-500 hover:text-red-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'events' ? 'bg-red-600' : 'bg-red-300'}`}></span>
                  Events
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('investor-relations')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'investor-relations' ? 'text-red-600 font-medium' : 'text-gray-500 hover:text-red-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'investor-relations' ? 'bg-red-600' : 'bg-red-300'}`}></span>
                  Investor Relations
                </button>
              </li>
            </ul>
          </div>
          
          {/* CSR */}
          <div>
            <h4 className="text-lg font-semibold mb-4 pb-2 border-b border-blue-600 text-blue-700">Corporate Responsibility</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => handleNavigation('csr-initiatives')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'csr-initiatives' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-blue-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'csr-initiatives' ? 'bg-blue-600' : 'bg-blue-300'}`}></span>
                  CSR Initiatives
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('community-health')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'community-health' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-blue-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'community-health' ? 'bg-blue-600' : 'bg-blue-300'}`}></span>
                  Community Health
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('sustainability')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'sustainability' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-blue-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'sustainability' ? 'bg-blue-600' : 'bg-blue-300'}`}></span>
                  Sustainability
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('ethical-practices')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'ethical-practices' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-blue-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'ethical-practices' ? 'bg-blue-600' : 'bg-blue-300'}`}></span>
                  Ethical Practices
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('partnerships')}
                  className={`w-full text-left transition-colors flex items-center ${activeTab === 'partnerships' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-blue-500'}`}
                >
                  <span className={`w-2 h-2 rounded-full mr-3 ${activeTab === 'partnerships' ? 'bg-blue-600' : 'bg-blue-300'}`}></span>
                  Partnerships
                </button>
              </li>
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 container mx-auto py-8 px-4">
          {/* Press Releases Section */}
          {activeTab === 'press-releases' && (
            <section>
              <h2 className="text-2xl font-bold text-red-700 mb-6">Press Releases</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pressReleases.map((release) => (
                  <div key={release.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-blue-800">{release.title}</h3>
                    <p className="text-gray-600 mt-2">Date: {release.date}</p>
                    <button className="mt-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
                      Read More
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* News Updates Section */}
          {activeTab === 'news-updates' && (
            <section>
              <h2 className="text-2xl font-bold text-red-700 mb-6">News Updates</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {newsUpdates.map((news) => (
                  <div key={news.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-semibold text-blue-800">{news.title}</h3>
                    <p className="text-gray-600 mt-2">Date: {news.date}</p>
                    <button className="mt-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
                      Read More
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Media Kit Section */}
          {activeTab === 'media-kit' && (
            <section>
              <h2 className="text-2xl font-bold text-red-700 mb-6">Media Kit</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-gray-700 mb-4">
                  Access our company logos, brand guidelines, executive bios, and other media resources.
                </p>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-6">
                  {['Company Logo Pack', 'Brand Guidelines', 'Executive Photos', 'Product Images'].map((item, index) => (
                    <div key={index} className="border border-orange-300 rounded-lg p-4 text-center bg-blue-50">
                      <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-8 h-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
                        </svg>
                      </div>
                      <h3 className="font-medium text-blue-800">{item}</h3>
                      <button className="mt-3 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm rounded hover:from-orange-600 hover:to-red-700 transition-colors">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Events Section */}
          {activeTab === 'events' && (
            <section>
              <h2 className="text-2xl font-bold text-red-700 mb-6">Upcoming Events</h2>
              <div className="grid gap-4">
                {events.map((event) => (
                  <div key={event.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start">
                      <div className="bg-red-100 text-red-800 px-4 py-2 rounded-lg mr-4">
                        <span className="block text-xl font-bold">{event.date.split('-')[2]}</span>
                        <span className="block text-sm">
                          {new Date(event.date).toLocaleString('default', { month: 'short' })}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-blue-800">{event.title}</h3>
                        <p className="text-gray-600 mt-1">
                          <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          </svg>
                          {event.location}
                        </p>
                      </div>
                    </div>
                    <button className="mt-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
                      Register
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Investor Relations Section */}
          {activeTab === 'investor-relations' && (
            <section>
              <h2 className="text-2xl font-bold text-red-700 mb-6">Investor Relations</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-800 mb-4">Financial Reports</h3>
                    <ul className="space-y-3">
                      {['Q3 2023 Earnings Report', 'Q2 2023 Earnings Report', '2022 Annual Report'].map((report, index) => (
                        <li key={index} className="flex justify-between items-center border-b border-gray-200 pb-2">
                          <span className="text-gray-700">{report}</span>
                          <button className="text-sm px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded hover:from-blue-600 hover:to-blue-800 transition-colors">
                            Download
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-blue-800 mb-4">Stock Information</h3>
                    <div className="bg-gradient-to-r from-blue-100 to-orange-100 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Current Price:</span>
                        <span className="text-xl font-bold text-green-700">$145.67</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Change:</span>
                        <span className="text-green-700">+2.34%</span>
                      </div>
                    </div>
                    <button className="mt-4 w-full px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded hover:from-orange-600 hover:to-red-700 transition-colors">
                      View Detailed Stock Information
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* CSR Initiatives Section */}
          {activeTab === 'csr-initiatives' && (
            <section>
              <h2 className="text-2xl font-bold text-blue-700 mb-6">CSR Initiatives</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-xl font-semibold text-blue-800 mb-4">Our Commitment</h3>
                    <p className="text-gray-700">
                      We are dedicated to making a positive impact on society through our comprehensive Corporate Social Responsibility programs. 
                      Our initiatives focus on education, environmental conservation, and community development.
                    </p>
                    <div className="mt-6 bg-gradient-to-r from-blue-100 to-orange-100 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">2023 Impact Report</h4>
                      <ul className="list-disc list-inside text-gray-700">
                        <li>Supported 15 local schools with educational resources</li>
                        <li>Reduced carbon emissions by 25% compared to 2022</li>
                        <li>Volunteered over 5,000 hours in community service</li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-blue-800 mb-4">Current Programs</h3>
                    <div className="space-y-4">
                      {['Education for All', 'Green Future Initiative', 'Community Wellness Program'].map((program, index) => (
                        <div key={index} className="border border-blue-200 rounded-lg p-4">
                          <h4 className="font-semibold text-blue-800">{program}</h4>
                          <p className="text-gray-600 text-sm mt-1">Active since January 2023</p>
                          <button className="mt-3 px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white text-sm rounded hover:from-blue-600 hover:to-blue-800 transition-colors">
                            Learn More
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Add similar sections for other CSR items: community-health, sustainability, ethical-practices, partnerships */}
          
          {/* Community Health Section */}
          {activeTab === 'community-health' && (
            <section>
              <h2 className="text-2xl font-bold text-blue-700 mb-6">Community Health</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-gray-700">
                  Our community health initiatives focus on improving access to healthcare, promoting wellness, and supporting medical research.
                </p>
                {/* Add more content here */}
              </div>
            </section>
          )}
          
          {/* Sustainability Section */}
          {activeTab === 'sustainability' && (
            <section>
              <h2 className="text-2xl font-bold text-blue-700 mb-6">Sustainability</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-gray-700">
                  We are committed to environmental sustainability through reducing our carbon footprint, conserving resources, and promoting eco-friendly practices.
                </p>
                {/* Add more content here */}
              </div>
            </section>
          )}
          
          {/* Ethical Practices Section */}
          {activeTab === 'ethical-practices' && (
            <section>
              <h2 className="text-2xl font-bold text-blue-700 mb-6">Ethical Practices</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-gray-700">
                  Our company operates with the highest ethical standards, ensuring fairness, transparency, and integrity in all our business practices.
                </p>
                {/* Add more content here */}
              </div>
            </section>
          )}
          
          {/* Partnerships Section */}
          {activeTab === 'partnerships' && (
            <section>
              <h2 className="text-2xl font-bold text-blue-700 mb-6">Partnerships</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-gray-700">
                  We collaborate with organizations around the world to amplify our impact and create meaningful change in communities.
                </p>
                {/* Add more content here */}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Footer */}
          <Footer />
    </div>
  );
};

export default CorporateMediaPage;