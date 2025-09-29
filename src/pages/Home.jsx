// import React from "react";
// import Header from "../components/Header";
// import Hero from "../components/Hero";
// import About from "../components/About";
// import Products from "../components/Products";
// import Services from "../components/Services";
// import Contact from "../components/Contact";
// import Footer from "../components/Footer";
// import CorporateResponsibility from '../components/CorporateResponsibility';
// const Home = () => {
//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Navbar */}
//       <Header />

//       {/* Hero Section */}
//       <main className="flex-1">
//         <section id="home" className="scroll-mt-16">
//           <Hero />
//         </section>

//           {/* Who We Are Section */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-gray-800 mb-6">Who We Are</h2>
//             <p className="text-lg text-gray-600">
//               At RRAC Healthcare, we combine science, innovation, and care to create pharmaceutical solutions 
//               that meet global healthcare needs. With state-of-the-art facilities and a strong commitment to quality, 
//               we ensure every product improves lives with trust and safety.
//             </p>
//           </div>
//         </div>
//       </section>
//   {/* Key Highlights Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             <div className="bg-white p-6 rounded-lg shadow-md text-center">
//               <div className="text-4xl mb-4">🌍</div>
//               <h3 className="text-xl font-semibold mb-2">20+ Trusted Products</h3>
//               <p className="text-gray-600">Covering critical therapeutic areas</p>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md text-center">
//               <div className="text-4xl mb-4">🏭</div>
//               <h3 className="text-xl font-semibold mb-2">World-Class Manufacturing</h3>
//               <p className="text-gray-600">WHO-GMP & ISO certified</p>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md text-center">
//               <div className="text-4xl mb-4">🔬</div>
//               <h3 className="text-xl font-semibold mb-2">Research Driven</h3>
//               <p className="text-gray-600">Continuous innovation in healthcare solutions</p>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md text-center">
//               <div className="text-4xl mb-4">🤝</div>
//               <h3 className="text-xl font-semibold mb-2">Global Partnerships</h3>
//               <p className="text-gray-600">Serving doctors, hospitals, and communities</p>
//             </div>
//           </div>
//         </div>
//       </section>

      
//         {/* Products */}
//         <section id="products" className="scroll-mt-16 bg-gray-50">
//           <Products />
//         </section>

//         {/* Services */}
//         <section id="services" className="scroll-mt-16">
//           <Services />
//         </section>
//    {/* Contact */}
//         {/* <section id="contact" className="scroll-mt-16 bg-gray-50">
//           <CorporateResponsibility  />
//         </section> */}
//         {/* Contact */}

//           {/* Why Choose Us Section */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Us</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//             <div className="flex items-start">
//               <div className="bg-blue-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold mb-2">Uncompromised Quality</h3>
//                 <p className="text-gray-600">WHO-GMP certified facilities ensuring the highest standards</p>
//               </div>
//             </div>
//             <div className="flex items-start">
//               <div className="bg-blue-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold mb-2">Affordable & Accessible</h3>
//                 <p className="text-gray-600">Medicines priced for communities worldwide</p>
//               </div>
//             </div>
//             <div className="flex items-start">
//               <div className="bg-blue-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold mb-2">Innovation at Core</h3>
//                 <p className="text-gray-600">Investing in R&D for better healthcare solutions</p>
//               </div>
//             </div>
//             <div className="flex items-start">
//               <div className="bg-blue-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                 </svg>
//               </div>
//               <div>
//                 <h3 className="text-xl font-semibold mb-2">Global Trust</h3>
//                 <p className="text-gray-600">Serving healthcare providers across multiple countries</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//   {/* Statistics Section */}
//       <section className="py-16 bg-blue-900 text-white">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
//             <div>
//               <div className="text-4xl md:text-5xl font-bold mb-2">10+</div>
//               <div className="text-lg">Years of Excellence</div>
//             </div>
//             <div>
//               <div className="text-4xl md:text-5xl font-bold mb-2">20+</div>
//               <div className="text-lg">Products Across 6 Categories</div>
//             </div>
//             <div>
//               <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
//               <div className="text-lg">Countries Served</div>
//             </div>
//             <div>
//               <div className="text-4xl md:text-5xl font-bold mb-2">1000+</div>
//               <div className="text-lg">Healthcare Professionals</div>
//             </div>
//           </div>
//         </div>
//       </section>
//           {/* Final CTA Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold text-gray-800 mb-6">Partner With Us to Shape the Future of Healthcare</h2>
//           <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
//             Join us in our mission to provide quality healthcare solutions to communities worldwide
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300">
//               Explore Products
//             </button>
//             <button className="bg-white border-2 border-blue-600 text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition duration-300">
//               Contact Us
//             </button>
//           </div>
//         </div>
//       </section>
//         {/* <section id="contact" className="scroll-mt-16 bg-gray-50">
//           <Contact />
//         </section> */}
//       </main>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default Home;


import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Products from "../components/Products";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import CorporateResponsibility from '../components/CorporateResponsibility';
   import { Link } from "react-router-dom";
const Home = () => {

    
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Header />

      {/* Hero Section */}
      <main className="flex-1">
        <section id="home" className="scroll-mt-16">
          <Hero />
        </section>

        {/* Who We Are Section */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-blue-900 mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-red-500 after:to-orange-500">
                Who We Are
              </h2>
              <p className="text-lg text-gray-700">
                At RRAC Healthcare, we combine science, innovation, and care to create pharmaceutical solutions 
                that meet global healthcare needs. With state-of-the-art facilities and a strong commitment to quality, 
                we ensure every product improves lives with trust and safety.
              </p>
            </div>
          </div>
        </section>

        {/* Key Highlights Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-lg shadow-lg text-center border-l-4 border-red-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl mb-4 text-blue-900">🌍</div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">20+ Trusted Products</h3>
                <p className="text-gray-600">Covering critical therapeutic areas</p>
              </div>
              <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-lg shadow-lg text-center border-l-4 border-orange-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl mb-4 text-blue-900">🏭</div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">World-Class Manufacturing</h3>
                <p className="text-gray-600">WHO-GMP & ISO certified</p>
              </div>
              <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-lg shadow-lg text-center border-l-4 border-yellow-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl mb-4 text-blue-900">🔬</div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">Research Driven</h3>
                <p className="text-gray-600">Continuous innovation in healthcare solutions</p>
              </div>
              <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-lg shadow-lg text-center border-l-4 border-blue-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="text-4xl mb-4 text-blue-900">🤝</div>
                <h3 className="text-xl font-semibold mb-2 text-blue-900">Global Partnerships</h3>
                <p className="text-gray-600">Serving doctors, hospitals, and communities</p>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="scroll-mt-16 bg-gradient-to-b from-blue-50 to-white">
          <Products />
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16 bg-white">
          <Services />
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-blue-900 mb-12 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-red-500 after:to-orange-500">
              Why Choose Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="flex items-start bg-white p-6 rounded-lg shadow-md">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-blue-900">Uncompromised Quality</h3>
                  <p className="text-gray-600">WHO-GMP certified facilities ensuring the highest standards</p>
                </div>
              </div>
              <div className="flex items-start bg-white p-6 rounded-lg shadow-md">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-blue-900">Affordable & Accessible</h3>
                  <p className="text-gray-600">Medicines priced for communities worldwide</p>
                </div>
              </div>
              <div className="flex items-start bg-white p-6 rounded-lg shadow-md">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-blue-900">Innovation at Core</h3>
                  <p className="text-gray-600">Investing in R&D for better healthcare solutions</p>
                </div>
              </div>
              <div className="flex items-start bg-white p-6 rounded-lg shadow-md">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 p-3 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-blue-900">Global Trust</h3>
                  <p className="text-gray-600">Serving healthcare providers across multiple countries</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-orange-300">10+</div>
                <div className="text-lg">Years of Excellence</div>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-orange-300">20+</div>
                <div className="text-lg">Products Across 6 Categories</div>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-orange-300">15+</div>
                <div className="text-lg">Countries Served</div>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-orange-300">1000+</div>
                <div className="text-lg">Healthcare Professionals</div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
   

<section className="py-16 bg-gradient-to-b from-blue-50 to-white">
  <div className="container mx-auto px-4 text-center">
    <h2 className="text-4xl font-bold text-blue-900 mb-6">
      Partner With Us to Shape the Future of Healthcare
    </h2>
    <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
      Join us in our mission to provide quality healthcare solutions to communities worldwide
    </p>
    
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      {/* Products Page */}
      <Link
        to="/products"
        className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 hover:from-red-600 hover:via-orange-600 hover:to-yellow-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        Explore Products
      </Link>

      {/* Contact Page */}
      <Link
        to="/contact"
        className="bg-white border-2 border-blue-600 text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition duration-300 shadow-md hover:shadow-lg"
      >
        Contact Us
      </Link>
    </div>
  </div>
</section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;