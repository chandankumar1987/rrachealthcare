// import { useState } from 'react';
// import rracLogo from '../assets/rrac-logo.png';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <header className="bg-gradient-to-r from-[#0845ee] to-[#eb1915] sticky top-0 z-50 shadow-lg">
//       <div className="container mx-auto px-4 py-3">
//         <div className="flex items-center justify-between">
//           {/* Logo */}
//           <div className="flex items-center space-x-3">
//             <img 
//               src={rracLogo} 
//               alt="RRAC Healthcare Pvt. Ltd." 
//               className="h-12 w-auto"
//             />
//             <div className="hidden sm:block">
//               <h1 className="text-xl font-bold text-white">RRAC Healthcare</h1>
//               <p className="text-xs text-blue-100">Pvt. Ltd.</p>
//             </div>
//           </div>
          
//           {/* Desktop Menu */}
//           <nav className="hidden md:flex items-center space-x-8">
//             <a href="#home" className="text-white hover:text-[#F59E0B] transition-colors font-medium py-2 relative group">
//               Home
//               <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F59E0B] transition-all group-hover:w-full"></span>
//             </a>
//             <a href="#about" className="text-white hover:text-[#F59E0B] transition-colors font-medium py-2 relative group">
//               About Us
//               <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F59E0B] transition-all group-hover:w-full"></span>
//             </a>
//             <a href="#products" className="text-white hover:text-[#F59E0B] transition-colors font-medium py-2 relative group">
//               Our Products
//               <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F59E0B] transition-all group-hover:w-full"></span>
//             </a>
//             <a href="#services" className="text-white hover:text-[#F59E0B] transition-colors font-medium py-2 relative group">
//               Services
//               <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F59E0B] transition-all group-hover:w-full"></span>
//             </a>
//             <a href="#contact" className="text-white hover:text-[#F59E0B] transition-colors font-medium py-2 relative group">
//               Contact
//               <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F59E0B] transition-all group-hover:w-full"></span>
//             </a>
//           </nav>

//           {/* Buttons */}
//           <div className="hidden md:flex items-center space-x-4">
//             <button className="px-4 py-2 text-[#1E3A8A] bg-white rounded-lg hover:bg-blue-50 transition-colors font-medium shadow-sm border border-blue-200">
//               Login
//             </button>
//             <button className="px-4 py-2 bg-[#F59E0B] text-white rounded-lg hover:bg-[#E57C00] transition-colors font-medium shadow-md">
//               Get Quote
//             </button>
//           </div>
          
//           {/* Mobile Menu Button */}
//           <button 
//             className="md:hidden text-white text-2xl p-1 rounded hover:bg-[#1E3A8A] transition-colors"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             aria-label="Toggle menu"
//           >
//             {isMenuOpen ? '✕' : '☰'}
//           </button>
//         </div>
        
//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden mt-4 pb-4 bg-white rounded-lg shadow-xl animate-fadeIn">
//             <div className="flex flex-col space-y-2 px-4 py-3">
//               <a href="#home" className="text-[#212121] hover:text-[#1E3A8A] py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
//                 Home
//               </a>
//               <a href="#about" className="text-[#212121] hover:text-[#1E3A8A] py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
//                 About Us
//               </a>
//               <a href="#products" className="text-[#212121] hover:text-[#1E3A8A] py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
//                 Our Products
//               </a>
//               <a href="#services" className="text-[#212121] hover:text-[#1E3A8A] py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
//                 Services
//               </a>
//               <a href="#contact" className="text-[#212121] hover:text-[#1E3A8A] py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
//                 Contact
//               </a>
//               <div className="flex flex-col space-y-3 pt-4 border-t border-gray-100">
//                <button className="px-4 py-2 text-[#1E3A8A] bg-white rounded-lg hover:bg-blue-50 transition-colors font-medium shadow-sm border border-blue-200">
//     Login
//   </button>
//                 <button className="w-full px-4 py-3 bg-[#F59E0B] text-white rounded-lg hover:bg-[#E57C00] transition-colors font-medium">
//                   Get Quote
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out;
//         }
//       `}</style>
//     </header>
//   );
// };

// export default Header;

// import { useState, useEffect } from "react";
// import rracLogo from '../assets/rrac-logo.png';
// import { Link } from "react-router-dom";
// // --- SVG Icons ---
// const MenuIcon = (props) => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
//   </svg>
// );

// const CloseIcon = (props) => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );

// // --- Navigation Data ---
// const navItems = [
//   { label: "Home", href: "/" },
//   { label: "About Us", href: "/about" },
//   { label: "Products", href: "/products" },
//   { label: "Services", href: "/services" },
//   { label: "Research & Innovation", href: "/research" },
// //   { label: "CSR / Sustainability", href: "/csr" },
// //   { label: "News & Media", href: "/news" },
// //   { label: "Investor Relations", href: "/investors" },
//   { label: "Careers", href: "/careers" },
//   { label: "Contact", href: "/contact" },
// ];

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Effect to prevent body scrolling when the mobile menu is open
//   useEffect(() => {
//     document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
//     return () => { document.body.style.overflow = 'auto'; };
//   }, [isMenuOpen]);

//   return (
//     <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo and Company Name */}
//           <a href="/" aria-label="Homepage" className="flex items-center">
//   <img
//     src={rracLogo}
//     alt="RRAC Healthcare Pvt. Ltd. Logo"
//     className="h-24 w-auto"
//     loading="eager" // Hint to load the logo first
//   />
// </a>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center space-x-8">
//             {navItems.map((item) => (
//               <Link
//                 to={item.href}
//                 className="font-medium text-slate-600 hover:text-orange-500 transition-colors duration-300"
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </nav>

//           {/* Desktop Action Buttons */}
//           <div className="hidden lg:flex items-center space-x-4">
//             <button className="font-medium text-slate-600 hover:text-orange-500 transition-colors duration-300 px-4 py-2 rounded-full">
//               Login
//             </button>
//             <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-105">
//               Get Quote
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="lg:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               aria-label="Toggle menu"
//               aria-controls="mobile-menu"
//               aria-expanded={isMenuOpen}
//               className="p-2 rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500"
//             >
//               {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu Panel */}
//       <div
//         id="mobile-menu"
//         className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out transform ${
//           isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
//         }`}
//       >
//         <div className="px-4 pt-2 pb-4">
//             <nav className="flex flex-col space-y-2">
//                 {navItems.map((item) => (
//                 <Link
//                     to={item.href}
//                     className="block px-4 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-500"
//                     onClick={() => setIsMenuOpen(false)}
//                 >
//                     {item.label}
//                 </Link>

//                 ))}
//             </nav>
//             <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col space-y-3">
//                 <button className="w-full text-center px-5 py-2.5 rounded-full text-orange-600 font-medium border border-orange-200 bg-orange-50/50 hover:bg-orange-100 transition">
//                     Login
//                 </button>
               
//             </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

// import { useState, useEffect } from "react";
// import rracLogo from '../assets/rrac-logo.png';
// import { Link } from "react-router-dom";

// // --- SVG Icons ---
// const MenuIcon = (props) => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
//   </svg>
// );

// const CloseIcon = (props) => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );

// // --- Navigation Data ---
// const navItems = [
//   { id: 1, label: "Home", href: "/" },
//   { id: 2, label: "About Us", href: "/about" },
//   { id: 3, label: "Products", href: "/products" },
//   { id: 4, label: "Services", href: "/services" },
//   { id: 5, label: "Research & Innovation", href: "/research" },
//   { id: 6, label: "Careers", href: "/careers" },
//   { id: 7, label: "Contact", href: "/contact" },
// ];

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Effect to prevent body scrolling when the mobile menu is open
//   useEffect(() => {
//     document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
//     return () => { document.body.style.overflow = 'auto'; };
//   }, [isMenuOpen]);

//   // Effect to add scroll detection for header styling
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
    
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <header className={`sticky top-0 z-50 transition-all duration-300 ${
//       isScrolled 
//         ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/60' 
//         : 'bg-white/80 backdrop-blur-md border-b border-slate-200/30'
//     }`}>
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo and Company Name */}
//           <Link to="/" aria-label="Homepage" className="flex items-center">
//             <img
//               src={rracLogo}
//               alt="RRAC Healthcare Pvt. Ltd. Logo"
//               className="h-16 md:h-20 w-auto transition-all duration-300"
//               loading="eager"
//             />
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center space-x-8">
//             {navItems.map((item) => (
//               <Link
//                 key={item.id}
//                 to={item.href}
//                 className="font-medium text-slate-600 hover:text-orange-500 transition-colors duration-300 relative group"
//               >
//                 {item.label}
//                 <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
//               </Link>
//             ))}
//           </nav>

//           {/* Desktop Action Buttons */}
//           <div className="hidden lg:flex items-center space-x-4">
            
        
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="lg:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               aria-label="Toggle menu"
//               aria-controls="mobile-menu"
//               aria-expanded={isMenuOpen}
//               className="p-2 rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500 transition-colors"
//             >
//               {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu Panel */}
//       <div
//         id="mobile-menu"
//         className={`lg:hidden fixed inset-0 bg-white z-40 transition-all duration-300 ease-in-out transform ${
//           isMenuOpen 
//             ? "opacity-100 translate-y-0" 
//             : "opacity-0 -translate-y-4 pointer-events-none"
//         }`}
//         style={{ top: '80px' }}
//       >
//         <div className="px-4 pt-2 pb-4 h-full overflow-y-auto">
//           <nav className="flex flex-col space-y-1">
//             {navItems.map((item) => (
//               <Link
//                 key={item.id}
//                 to={item.href}
//                 className="block px-4 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-500 transition-colors"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </nav>
//           <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col space-y-3">
           
//             <button className="w-full text-center px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all">
//               Login
//             </button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import { useState, useEffect } from "react";
import rracLogo from '../assets/rrac-logo.png';
import { Link } from "react-router-dom";

// --- SVG Icons ---
const MenuIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// --- Navigation Data ---
const navItems = [
  { id: 1, label: "Home", href: "/" },
  { id: 2, label: "About Us", href: "/about" },
  { id: 3, label: "Products", href: "/products" },
  { id: 4, label: "Services", href: "/services" },
  { id: 5, label: "Research & Innovation", href: "/research" },
  { id: 6, label: "Careers", href: "/careers" },
  { id: 7, label: "Contact", href: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to prevent body scrolling when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isMenuOpen]);

  // Effect to add scroll detection for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/60' 
        : 'bg-white/80 backdrop-blur-md border-b border-slate-200/30'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Company Name */}
          <Link to="/" aria-label="Homepage" className="flex items-center">
            <img
              src={rracLogo}
              alt="RRAC Healthcare Pvt. Ltd. Logo"
              className="h-16 md:h-20 w-auto transition-all duration-300"
              loading="eager"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="font-medium text-slate-600 hover:text-orange-500 transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
              className="p-2 rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500 transition-colors"
            >
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel - FIXED: Full viewport height and proper z-index */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? "opacity-100 translate-y-0" 
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        style={{ 
          top: '80px', // Start below header
          height: 'calc(100vh - 80px)', // Full height minus header
          backgroundColor: 'white'
        }}
      >
        <div className="h-full overflow-y-auto">
          <nav className="flex flex-col space-y-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="block px-4 py-3 rounded-md text-base font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {/* <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col space-y-3 p-4">
            <button className="w-full text-center px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all">
              Login
            </button>
          </div> */}
        </div>
      </div>
    </header>
  );
};

export default Header;