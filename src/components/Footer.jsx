


// import React from 'react';
// import rracLogo from '../assets/rrac-logo.png';
// import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
// import { Link } from "react-router-dom"
// const Footer = () => {
//   return (
//     //   <footer className="bg-gradient-to-r from-blue-800 to-red-800 text-white py-8 px-4 mt-12">
//       <footer className="bg-gray-900 text-white"> 
//       {/* Main Footer Content */}
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
//           {/* Company Info */}
//           <div className="lg:col-span-2">
//             <div className="flex items-center mb-6">
//               <img
//                 src={rracLogo}
//                 alt="RRAC Healthcare Pvt. Ltd. Logo"
//                 className="h-24 w-auto mr-4"
//                 loading="eager"
//               />
//               <h3 className="text-xl font-bold text-white">RRAC Healthcare Pvt. Ltd.</h3>
//             </div>
//             <p className="text-gray-400 mb-4 leading-relaxed">
//               Committed to delivering high-quality pharmaceutical solutions that enhance lives and contribute to a healthier society.
//             </p>
//             <div className="flex items-center mt-2">
//               <div className="h-5 w-5 bg-green-500 rounded-full mr-2"></div>
//               <span className="text-sm text-gray-400">ISO 9001:2015 Certified</span>
//             </div>
//           </div>
          
//           {/* Quick Links */}
//           <div>
//             <h4 className="text-lg font-semibold mb-6 pb-2 border-b border-rracGold">Quick Links</h4>
//             <ul className="space-y-3">
//               <li><a href="#home" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
//                 Home
//               </a></li>
//               <li><a href="#about" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
//                 About Us
//               </a></li>
//               <li><a href="#products" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
//                 Products
//               </a></li>
//               <li><a href="#quality" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
//                 Quality Assurance
//               </a></li>
//               <li><a href="#contact" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
//                 Contact
//               </a></li>
//             </ul>
//           </div>
          
//           {/* News Media */}
//           <div>
//             <h4 className="text-lg font-semibold mb-6 pb-2 border-b border-rracRed">News Media</h4>
//             <ul className="space-y-3">
//               <li>
//                <Link 
//         to="/CorporateMediaPage#press-releases" 
//         className="text-gray-400 hover:text-rracRed transition-colors flex items-center"
//       >
//         <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
//         Press Releases
//       </Link>
//               </li>
//               <li>
//                  <Link 
//         to="/CorporateMediaPage#news-updates" 
//         className="text-gray-400 hover:text-rracRed transition-colors flex items-center"
//       >
//         <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
//         News Updates
//       </Link>
//               </li>
//               <li>
//                <Link 
//         to="/CorporateMediaPage#media-kit" 
//         className="text-gray-400 hover:text-rracRed transition-colors flex items-center"
//       >
//         <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
//         Media Kit
//       </Link>
//               </li>
//               <li>
//                 <Link 
//         to="/CorporateMediaPage#events" 
//         className="text-gray-400 hover:text-rracRed transition-colors flex items-center"
//       >
//         <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
//         Events
//       </Link>
//               </li>
//               <li>
//                <Link 
//         to="/CorporateMediaPage#investor-relations" 
//         className="text-gray-400 hover:text-rracRed transition-colors flex items-center"
//       >
//         <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
//         Investor Relations
//       </Link>
//               </li>
//             </ul>
//           </div>
          
//           {/* CSR */}
//           <div>
//             <h4 className="text-lg font-semibold mb-6 pb-2 border-b border-rracBlue">Corporate Responsibility</h4>
//             <ul className="space-y-3">
//               <li>
//                <Link 
//         to="/CorporateMediaPage#csr-initiatives" 
//         className="text-gray-400 hover:text-rracBlue transition-colors flex items-center"
//       >
//         <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
//         CSR Initiatives
//       </Link>
//               </li>
//               <li><Link  to="/CorporateMediaPage#community-health" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
//                 Community Health
//               </Link></li>
//               <li><Link  to="/CorporateMediaPage#sustainability" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
//                 Sustainability
//               </Link></li>
//               <li><Link h to="/CorporateMediaPage#ethical-practices" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
//                 Ethical Practices
//               </Link></li>
//               <li><Link  to="/CorporateMediaPage#partnerships" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
//                 <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
//                 Partnerships
//               </Link></li>
//             </ul>
//           </div>
//         </div>
        
//         {/* Contact Info & Social Media */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-8 border-t border-gray-800">
//           {/* Contact Info */}
//           <div>
//             <h4 className="text-lg font-semibold mb-4 text-rracGold">Contact Information</h4>
//             <div className="space-y-4">
//               <div className="flex items-start">
//                 <div className="mt-1 mr-3 text-rracGold">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 极 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 极 3 3 0 016 0z" />
//                   </svg>
//                 </div>
//                 <p className="text-gray-400">
//                   123 Pharma Plaza, Medical District<br />
//                   Mumbai, Maharashtra 400001<br />
//                   India
//                 </p>
//               </div>
              
//               <div className="flex items-center">
//                 <div className="mr-3 text-rracRed">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502极4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
//                   </svg>
//                 </div>
//                 <p className="text-gray-400">+91 22 1234 5678</p>
//               </div>
              
//               <div className="flex items-center">
//                 <div className="mr-3 text-rracBlue">
//                   <svg xmlns="http极://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 极9h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//                   </svg>
//                 </div>
//                 <p className="text-gray-400">info@rrachealthcare.com</p>
//               </div>
//             </div>
//           </div>
          
//         {/* Social Media */}
// <div>
//   <h4 className="text-lg font-semibold mb-4 text-rracGold">Follow Us</h4>
//   <p className="text-gray-400 mb-4">Stay connected with us on social media</p>
//   <div className="flex space-x-4">
//     <a
//       href="#"
//       className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracBlue transition-all transform hover:-translate-y-1"
//     >
//       <FaFacebookF className="text-white text-xl" />
//     </a>
//     <a
//       href="#"
//       className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracRed transition-all transform hover:-translate-y-1"
//     >
//       <FaTwitter className="text-white text-xl" />
//     </a>
//     <a
//       href="#"
//       className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracGold transition-all transform hover:-translate-y-1"
//     >
//       <FaInstagram className="text-white text-xl" />
//     </a>
//     <a
//       href="#"
//       className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracBlue transition-all transform hover:-translate-y-1"
//     >
//       <FaLinkedinIn className="text-white text-xl" />
//     </a>
//   </div>
// </div>
//         </div>
//       </div>
      
//       {/* Copyright Section */}
//       <div className="bg-gray-800 py-6">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row justify-between items-center">
//             <p className="text-gray-400 text-sm mb-4 md:mb-0">
//               &copy; 2024 RRAC Healthcare Pvt. Ltd. All rights reserved.
//             </p>
//            <div className="flex space-x-6">
//   <Link 
//     to="/privacy-policy" 
//     className="text-gray-400 hover:text-rracGold text-sm transition-colors"
//   >
//     Privacy Policy
//   </Link>

//   <Link 
//     to="/terms-of-service" 
//     className="text-gray-400 hover:text-rracRed text-sm transition-colors"
//   >
//     Terms of Service
//   </Link>

//   <Link 
//     to="/cookie-policy" 
//     className="text-gray-400 hover:text-rracBlue text-sm transition-colors"
//   >
//     Cookie Policy
//   </Link>

//   <Link 
//     to="/disclaimer" 
//     className="text-gray-400 hover:text-rracGold text-sm transition-colors"
//   >
//     Disclaimer
//   </Link>
// </div>
//           </div>
//         </div>
//       </div>

//       {/* Add custom styles for the color scheme */}
//       <style jsx>{`
//         :root {
//           --rracRed: #e63946;
//           --rracGold: #fca311;
//           --rracBlue: #1d3557;
//         }
        
//         .text-rracRed { color: #e63946; }
//         .bg-rracRed { background-color: #e63946; }
//         .border-rracRed { border-color: #e63946; }
        
//         .text-rracGold { color: #fca311; }
//         .bg-rracGold { background-color: #fca311; }
//         .border-rracGold { border-color: #fca311; }
        
//         .text-rracBlue { color: #1d3557; }
//         .bg-rracBlue { background-color: #1d3557; }
//         .border-rracBlue { border-color: #1d3557; }
//       `}</style>
//     </footer>
//   );
// };

// export default Footer;


import React from 'react';
import rracLogo from '../assets/rrac-logo.png';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white"> 
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <img
                src={rracLogo}
                alt="RRAC Healthcare Pvt. Ltd. Logo"
                className="h-24 w-auto mr-4"
                loading="eager"
              />
              <h3 className="text-xl font-bold text-white">RRAC Healthcare Pvt. Ltd.</h3>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Committed to delivering high-quality pharmaceutical solutions that enhance lives and contribute to a healthier society.
            </p>
            <div className="flex items-center mt-2">
              <div className="h-5 w-5 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-400">ISO 9001:2015 Certified</span>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 pb-2 border-b border-rracGold">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
                Home
              </Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
                About Us
              </Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
                Products
              </Link></li>
              <li><Link to="/quality" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
                Quality Assurance
              </Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-rracGold transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracGold rounded-full mr-3"></span>
                Contact
              </Link></li>
            </ul>
          </div>
          
          {/* News Media */}
          <div>
            <h4 className="text-lg font-semibold mb-6 pb-2 border-b border-rracRed">News Media</h4>
            <ul className="space-y-3">
              <li><Link to="/CorporateMediaPage#press-releases" className="text-gray-400 hover:text-rracRed transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
                Press Releases
              </Link></li>
              <li><Link to="/CorporateMediaPage#news-updates" className="text-gray-400 hover:text-rracRed transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
                News Updates
              </Link></li>
              <li><Link to="/CorporateMediaPage#media-kit" className="text-gray-400 hover:text-rracRed transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
                Media Kit
              </Link></li>
              <li><Link to="/CorporateMediaPage#events" className="text-gray-400 hover:text-rracRed transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
                Events
              </Link></li>
              <li><Link to="/CorporateMediaPage#investor-relations" className="text-gray-400 hover:text-rracRed transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracRed rounded-full mr-3"></span>
                Investor Relations
              </Link></li>
            </ul>
          </div>
          
          {/* CSR */}
          <div>
            <h4 className="text-lg font-semibold mb-6 pb-2 border-b border-rracBlue">Corporate Responsibility</h4>
            <ul className="space-y-3">
              <li><Link to="/CorporateMediaPage#csr-initiatives" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
                CSR Initiatives
              </Link></li>
              <li><Link to="/CorporateMediaPage#community-health" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
                Community Health
              </Link></li>
              <li><Link to="/CorporateMediaPage#sustainability" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
                Sustainability
              </Link></li>
              <li><Link to="/CorporateMediaPage#ethical-practices" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
                Ethical Practices
              </Link></li>
              <li><Link to="/CorporateMediaPage#partnerships" className="text-gray-400 hover:text-rracBlue transition-colors flex items-center">
                <span className="w-2 h-2 bg-rracBlue rounded-full mr-3"></span>
                Partnerships
              </Link></li>
            </ul>
          </div>
        </div>
        
        {/* Contact Info & Social Media */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-8 border-t border-gray-800">
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-rracGold">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="mt-1 mr-3 text-rracGold">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 极 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0极" />
                  </svg>
                </div>
                <p className="text-gray-400">
                  Rrac Healthcare Pvt Ltd <br />
303/A, Ashapalms Society,
Shiv Shakti Nagar, Dawdi,

 <br />
                  Dombivli (E), Thane (Mumbai), MH - 421203<br />
                  India
                </p>
              </div>
              
              <div className="flex items-center">
                <div className="mr-3 text-rracRed">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <p className="text-gray-400">+91 7004830042</p>
              </div>
              
              <div className="flex items-center">
                <div className="mr-3 text-rracBlue">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-400">info@rrachealthcare.com</p>
              </div>
            </div>
          </div>
          
          {/* Social Media */}
       <div>
  <h4 className="text-lg font-semibold mb-4 text-rracGold">Follow Us</h4>
  <p className="text-gray-400 mb-4">Stay connected with us on social media</p>
  <div className="flex space-x-4">
    <a
      href="https://www.facebook.com/share/19WUh1r8mr/"
      target="_blank"
      rel="noopener noreferrer"
      className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracBlue transition-all transform hover:-translate-y-1"
    >
      <FaFacebookF className="text-white text-xl" />
    </a>
    <a
      href="https://x.com/LtdRrac?t=yh2jXHPX0VQb5lTuUiWcpA&s=08"
      target="_blank"
      rel="noopener noreferrer"
      className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracRed transition-all transform hover:-translate-y-1"
    >
      <FaTwitter className="text-white text-xl" />
    </a>
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracGold transition-all transform hover:-translate-y-1"
    >
      <FaInstagram className="text-white text-xl" />
    </a>
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      className="h-12 w-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rracBlue transition-all transform hover:-translate-y-1"
    >
      <FaLinkedinIn className="text-white text-xl" />
    </a>
  </div>
</div>

        </div>
      </div>
      
      {/* Copyright Section */}
      <div className="bg-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2025 RRAC Healthcare Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link 
                to="/privacy-policy" 
                className="text-gray-400 hover:text-rracGold text-sm transition-colors"
              >
                Privacy Policy
              </Link>

              <Link 
                to="/terms-of-service" 
                className="text-gray-400 hover:text-rracRed text-sm transition-colors"
              >
                Terms of Service
              </Link>

              <Link 
                to="/cookie-policy" 
                className="text-gray-400 hover:text-rracBlue text-sm transition-colors"
              >
                Cookie Policy
              </Link>

              <Link 
                to="/disclaimer" 
                className="text-gray-400 hover:text-rracGold text-sm transition-colors"
              >
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom styles for the color scheme */}
      <style jsx>{`
        :root {
          --rracRed: #e63946;
          --rracGold: #fca311;
          --rracBlue: #1d3557;
        }
        
        .text-rracRed { color: #e63946; }
        .bg-rracRed { background-color: #e63946; }
        .border-rrac极ed { border-color: #e63946; }
        
        .text-rracGold { color: #fca311; }
        .bg-rracGold { background-color: #fca311; }
        .border-rracGold { border-color: #fca311; }
        
        .text-rracBlue { color: #1d3557; }
        .bg-rracBlue { background-color: #1d3557; }
        .border-rracBlue { border-color: #1d3557; }
      `}</style>
    </footer>
  );
};

export default Footer;