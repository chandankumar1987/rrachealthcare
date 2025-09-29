// import React from 'react';

// // Hero component with farmer animation
// const Hero = () => {
//   return (
//     <section id="home" className="hero-bg py-16 md:py-24 overflow-hidden relative">
//       {/* Background pattern */}
//       <div className="absolute inset-0 opacity-10">
//         <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><path d="M0 0h30v30H0z" fill="%233b82f6" fill-opacity="0.2"/><path d="M30 30h30v30H30z" fill="%23ef4444" fill-opacity="0.2"/></svg>')`}}></div>
//       </div>
      
//       {/* Farmer animation */}
//       <div className="farmer w-40 md:w-56 float-animation">
//         <svg viewBox="0 0 200 200" className="w-full h-auto">
//           {/* Farmer body */}
//           <g className="farmer-body">
//             {/* Legs */}
//             <rect x="85" y="120" width="10" height="40" fill="#4b5563" rx="2" />
//             <rect x="105" y="120" width="10" height="40" fill="#4b5563" rx="2" />
            
//             {/* Body */}
//             <rect x="80" y="80" width="40" height="40" fill="#3b82f6" rx="5" />
            
//             {/* Head */}
//             <circle cx="100" cy="65" r="15" fill="#fcd34d" />
            
//             {/* Hat */}
//             <path d="M75,60 H125 A10,10 0 0,1 135,70 V75 A0,0 0 0,1 75,75 V70 A10,10 0 0,1 75,60" fill="#ef4444" />
            
//             {/* Arms */}
//             <rect x="70" y="85" width="10" height="25" fill="#3b82f6" rx="5" className="farmer-arm" />
//             <rect x="120" y="85" width="10" height="25" fill="#3b82f6" rx="5" />
            
//             {/* Tool (medical cross) */}
//             <rect x="65" y="85" width="20" height="5" fill="#ef4444" rx="2" />
//             <rect x="72.5" y="78" width="5" height="20" fill="#ef4444" rx="2" />
//           </g>
//         </svg>
//       </div>
      
//       <div className="container mx-auto px-4 relative z-10">
//         <div className="flex flex-col md:flex-row items-center">
//           <div className="md:w-1/2 mb-10 md:mb-0">
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
//               Quality Healthcare <span className="text-red-600">Solutions</span>
//             </h1>
//             <p className="text-xl text-gray-600 mb-8">
//               RRAC Healthcare is committed to providing affordable, high-quality pharmaceutical products 
//               and healthcare solutions that meet international standards.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4">
//               <button className="px-6 py-3 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors font-medium shadow-md flex items-center justify-center">
//                 <span>Explore Products</span>
//                 <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
//                 </svg>
//               </button>
//               <button className="px-6 py-3 border border-blue-800 text-blue-800 rounded-lg hover:bg-blue-800 hover:text-white transition-colors font-medium flex items-center justify-center">
//                 <span>Learn More</span>
//                 <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
//                 </svg>
//               </button>
//             </div>
//           </div>
//           <div className="md:w-1/2 relative">
//             {/* Orbit Animation */}
//             <div className="relative mx-auto w-80 h-80">
//               {/* Main orbit curve (red) */}
//               <div className="absolute inset-0 rounded-full border-2 border-red-600 border-dashed pulse-soft"></div>
              
//               {/* Secondary orbit curve (blue) */}
//               <div className="absolute inset-8 rounded-full border-2 border-blue-800 border-dashed"></div>
              
//               {/* Central medical icon with orange accent */}
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="w-24 h-24 bg-blue-800 rounded-full flex items-center justify-center shadow-lg">
//                   <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
//                   </svg>
//                 </div>
//               </div>
              
//               {/* Orbiting dots (orange) */}
//               <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-orange-500 rounded-full shadow-md orbit-animation"></div>
//               <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-orange-500 rounded-full shadow-md orbit-animation orbit-delay-1"></div>
//               <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-6 h-6 bg-orange-500 rounded-full shadow-md orbit-animation orbit-delay-2"></div>
//               <div className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-orange-500 rounded-full shadow-md orbit-animation orbit-delay-3"></div>
//             </div>
            
//             {/* Stats grid */}
//             <div className="grid grid-cols-2 gap-4 mt-8">
//               <div className="bg-white p-4 rounded-xl shadow-md text-center border-t-4 border-red-600">
//                 <div className="text-2xl font-bold text-black mb-1">500+</div>
//                 <div className="text-gray-600 text-sm">Products</div>
//               </div>
//               <div className="bg-white p-4 rounded-xl shadow-md text-center border-t-4 border-blue-800">
//                 <div className="text-2xl font-bold text-black mb-1">25+</div>
//                 <div className="text-gray-600 text-sm">Years Experience</div>
//               </div>
//               <div className="bg-white p-4 rounded-xl shadow-md text-center border-t-4 border-orange-500">
//                 <div className="text-2xl font-bold text-black mb-1">1M+</div>
//                 <div className="text-gray-600 text-sm">Customers Served</div>
//               </div>
//               <div className="bg-white p-4 rounded-xl shadow-md text-center border-t-4 border-red-600">
//                 <div className="text-md font-bold text-black mb-1">WHO-GMP</div>
//                 <div className="text-gray-600 text-sm">Certified</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;


// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// // Example product data (replace with API or your DB)
// const products = [
//   {
//     id: "amrrac-t",
//     name: "AMRRAC-T",
//     tagline: "Expectorant Syrup",
//     description: "Fast & effective relief from cough, congestion and breathing difficulty.",
//     ingredients: "Ambroxol + Terbutaline + Guaiphenesin + Menthol",
//     benefits: [
//       "Relieves chest congestion",
//       "Soothes throat irritation",
//       "Improves breathing",
//     ],
//     indications: ["Bronchial Asthma", "Chronic Bronchitis", "COPD"],
//     image: "/images/amrrac-t.png", // place in public/images/
//   },
//   {
//     id: "amrrac-l",
//     name: "AMRRAC-L",
//     tagline: "Powerful Relief",
//     description: "Dual action syrup for cough & congestion.",
//     ingredients: "Levosalbutamol + Ambroxol + Guaiphenesin",
//     benefits: ["Opens airways", "Clears mucus", "Reduces cough"],
//     indications: ["Asthma", "Cough with Phlegm", "Breathing Disorders"],
//     image: "/images/amrrac-l.png",
//   },
// ];

// const variants = {
//   enter: (direction) => ({
//     x: direction > 0 ? 1000 : -1000,
//     opacity: 0,
//   }),
//   center: {
//     zIndex: 1,
//     x: 0,
//     opacity: 1,
//   },
//   exit: (direction) => ({
//     zIndex: 0,
//     x: direction < 0 ? 1000 : -1000,
//     opacity: 0,
//   }),
// };

// const Hero = () => {
//   const [[page, direction], setPage] = useState([0, 0]);
//   const currentProduct = products[page];

//   const paginate = (newDirection) => {
//     setPage([
//       (page + newDirection + products.length) % products.length,
//       newDirection,
//     ]);
//   };

//   return (
//     <section className="relative w-full h-[90vh] overflow-hidden bg-gradient-to-br from-blue-900 via-sky-700 to-cyan-600">
//       <div className="absolute inset-0 bg-black/40" />

//       {/* Slides */}
//       <AnimatePresence initial={false} custom={direction}>
//         <motion.div
//           key={page}
//           custom={direction}
//           variants={variants}
//           initial="enter"
//           animate="center"
//           exit="exit"
//           transition={{
//             x: { type: "spring", stiffness: 300, damping: 30 },
//             opacity: { duration: 0.2 },
//           }}
//           className="relative z-10 w-full h-full flex flex-col justify-center text-white px-6 md:px-20"
//         >
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
//             {/* Left Side */}
//             <div>
//               <h1 className="text-4xl md:text-6xl font-extrabold mb-2 drop-shadow-lg uppercase">
//                 {currentProduct.name}
//               </h1>
//               <h2 className="text-xl md:text-3xl font-semibold text-red-300 mb-6 drop-shadow">
//                 {currentProduct.tagline}
//               </h2>
//               <p className="text-lg md:text-xl font-light mb-6 max-w-xl">
//                 {currentProduct.description}
//               </p>

//               {/* Composition */}
//               <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-4">
//                 <h3 className="text-lg font-bold text-yellow-300 mb-2">
//                   Composition
//                 </h3>
//                 <p>{currentProduct.ingredients}</p>
//               </div>

//               {/* Benefits & Indications */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
//                   <h3 className="text-lg font-bold text-sky-300 mb-2">
//                     Benefits
//                   </h3>
//                   <ul className="list-disc list-inside space-y-1">
//                     {currentProduct.benefits.map((b, i) => (
//                       <li key={i}>{b}</li>
//                     ))}
//                   </ul>
//                 </div>
//                 <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
//                   <h3 className="text-lg font-bold text-pink-300 mb-2">
//                     Indications
//                   </h3>
//                   <ul className="list-disc list-inside space-y-1">
//                     {currentProduct.indications.map((ind, i) => (
//                       <li key={i}>{ind}</li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>

//             {/* Right Side (Image) */}
//             <div className="flex flex-col items-center">
//               <img
//                 src={currentProduct.image}
//                 alt={currentProduct.name}
//                 className="w-56 h-auto drop-shadow-2xl"
//               />
//               <p className="mt-6 text-lg font-semibold text-red-400 bg-white/20 px-4 py-2 rounded-lg">
//                 For Assured Relief from Cough & Congestion
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {/* Navigation Arrows */}
//       <button
//         onClick={() => paginate(-1)}
//         className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full shadow-lg"
//       >
//         <ChevronLeft className="w-6 h-6" />
//       </button>
//       <button
//         onClick={() => paginate(1)}
//         className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full shadow-lg"
//       >
//         <ChevronRight className="w-6 h-6" />
//       </button>

//       {/* Pagination Dots */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
//         {products.map((_, idx) => (
//           <button
//             key={idx}
//             onClick={() => setPage([idx, idx > page ? 1 : -1])}
//             className={`w-3 h-3 rounded-full transition-all ${
//               idx === page ? "bg-red-400 w-6" : "bg-white/50"
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Hero;

// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// // Product data with new fields for the redesigned layout
// const products = [
//   {
//     id: 'amrrac-t',
//     name: 'Amrrac-T Syrup',
//     tagline: 'Right Choice against wet Cough',
//     description: 'A sugar-free syrup that provides assured relief from cough and congestion, making breathing easy.',
//     ingredients: [
//       { name: 'Ambroxol Hydrochloride 15mg', benefit: 'Mucolytic, Mucokinetic control Bronchial inflammation' },
//       { name: 'Terbutaline Sulphate 1.25mg', benefit: 'Dilates the lungs and helps in drainage of sticky mucus' },
//       { name: 'Guaiphenesin 50mg', benefit: 'Reduces stickiness and facilitates expectoration' },
//       { name: 'Menthol 2.5mg', benefit: 'Soothes the irritated and inflamed throat' }
//     ],
//     indications: ['Bronchial asthma', 'COPD / URTI', 'Pulmonary emphysema', 'Smoking Cough'],
//     image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
//     color: 'from-blue-700 to-blue-900',
//     bgColor: 'bg-blue-800',
//     // New medicine-themed background images
//     pattern: 'https://images.unsplash.com/photo-1550572017-edd951b55104?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1cHBsZW1lbnRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60',
//     molecules: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9sZWN1bGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60'
//   },
//   {
//     id: 'vitasave',
//     name: 'Vitasave Syrup',
//     tagline: 'Boosts Body Immunity',
//     description: 'A comprehensive multivitamin and multimineral supplement to boost body immunity, combat weakness, and support overall health.',
//     ingredients: [
//       { name: 'Multivitamins', benefit: 'Supports overall health and immunity' },
//       { name: 'Minerals', benefit: 'Essential for body functions and bone health' },
//       { name: 'Antioxidants', benefit: 'Protects cells from damage and supports recovery' }
//     ],
//     indications: ['General weakness', 'Nutritional deficiency', 'Low immunity', 'Fatigue'],
//     image: 'https://images.unsplash.com/photo-1632889719793-79b65d3f4e02?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dml0YW1pbnN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
//     color: 'from-red-600 to-red-800',
//     bgColor: 'bg-red-700',
//     pattern: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHZpdGFtaW5zfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60',
//     molecules: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9sZWN1bGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60'
//   },
//   {
//     id: 'rracpar-sp',
//     name: 'Rracpar-SP Tablets',
//     tagline: 'Smart Way to Tackle Pain & Inflammation',
//     description: 'A safe and superior analgesic with anti-inflammatory properties for effective relief.',
//     ingredients: [
//       { name: 'Aceclofenac', benefit: 'Relieves pain and reduces inflammation' },
//       { name: 'Paracetamol', benefit: 'Provides effective pain relief' },
//       { name: 'Serratiopeptidase', benefit: 'Reduces swelling and speeds up tissue repair' }
//     ],
//     indications: ['Soft tissue injury', 'Dysmenorrhea', 'Flare-up of OA/RA/Gout', 'Tooth extraction'],
//     image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
//     color: 'from-slate-800 to-slate-900',
//     bgColor: 'bg-slate-800',
//     pattern: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
//     molecules: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9sZWN1bGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60'
//   },
//   {
//     id: 'cadmox-9g',
//     name: 'Cadmox 9G Softgel Capsules',
//     tagline: 'A Stunning Supplement for a Healthy Life',
//     description: 'A potent supplement to improve cardiac and neurological performance.',
//     ingredients: [
//       { name: 'Ginseng', benefit: 'Boosts energy and reduces stress' },
//       { name: 'Omega-3', benefit: 'Supports heart and brain health' },
//       { name: 'Lycopene', benefit: 'Powerful antioxidant protection' },
//       { name: 'Vitamins & Minerals', benefit: 'Essential for overall health' }
//     ],
//     indications: ['Stress', 'Chronic Fatigue', 'Diabetes', 'Heart disorders'],
//     image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1cHBsZW1lbnRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60',
//     color: 'from-green-700 to-green-900',
//     bgColor: 'bg-green-800',
//     pattern: 'https://images.unsplash.com/photo-1550572017-edd951b55104?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1cHBsZW1lbnRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60',
//     molecules: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9sZWN1bGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60'
//   },
// ];

// const variants = {
//   enter: (direction) => ({
//     x: direction > 0 ? 1000 : -1000,
//     opacity: 0,
//   }),
//   center: {
//     x: 0,
//     opacity: 1,
//   },
//   exit: (direction) => ({
//     x: direction < 0 ? 1000 : -1000,
//     opacity: 0,
//   }),
// };

// const Hero = () => {
//   const [[page, direction], setPage] = useState([0, 0]);
//   const productIndex = wrap(0, products.length, page);

//   const paginate = (newDirection) => {
//     setPage([page + newDirection, newDirection]);
//   };

//   // Add the useEffect hook for automatic cycling
//   useEffect(() => {
//     const interval = setInterval(() => {
//       // Moves to the next slide
//       setPage(([currentPage]) => [currentPage + 1, 1]);
//     }, 5000); // 5000 milliseconds = 5 seconds
    
//     // Cleanup function to clear the interval when the component unmounts
//     return () => clearInterval(interval);
//   }, []); // Empty dependency array ensures this effect runs only once

//   const currentProduct = products[productIndex];

//   return (
//     <section id="products" className="relative w-full h-screen overflow-hidden">
//       <AnimatePresence initial={false} custom={direction}>
//         {/* Background with multiple layers */}
//         <motion.div
//           key={page + 'bg'}
//           custom={direction}
//           variants={variants}
//           initial="enter"
//           animate="center"
//           exit="exit"
//           transition={{
//             x: { type: 'spring', stiffness: 300, damping: 30 },
//             opacity: { duration: 0.5 },
//           }}
//           className="absolute inset-0"
//         >
//           {/* Main background image */}
//           <div 
//             className="absolute inset-0 bg-cover bg-center opacity-20"
//             style={{ backgroundImage: `url(${currentProduct.pattern})` }}
//           ></div>
          
//           {/* Molecular structure overlay */}
//           <div 
//             className="absolute inset-0 bg-cover bg-center opacity-10"
//             style={{ backgroundImage: `url(${currentProduct.molecules})` }}
//           ></div>
          
//           {/* Product image */}
//           <div 
//             className="absolute inset-0 bg-cover bg-center opacity-30"
//             style={{ backgroundImage: `url(${currentProduct.image})` }}
//           ></div>
          
//           {/* Fallback background color */}
//           <div className={`absolute inset-0 ${currentProduct.bgColor}`}></div>
          
//           {/* Gradient overlay */}
//           <div className={`absolute inset-0 bg-gradient-to-r ${currentProduct.color} opacity-85`}></div>
          
//           {/* Medical pattern overlay */}
// <div
//   className="absolute inset-0 opacity-10"
//   style={{
//     backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='20' y='0' width='10' height='50' fill='%23ffffff'/%3E%3Crect x='0' y='20' width='50' height='10' fill='%23ffffff'/%3E%3C/svg%3E")`,
//     backgroundSize: '50px 50px',
//   }}
// ></div>




//         </motion.div>

//         {/* Content Overlay */}
//         <motion.div
//           key={page}
//           custom={direction}
//           variants={variants}
//           initial="enter"
//           animate="center"
//           exit="exit"
//           transition={{
//             x: { type: 'spring', stiffness: 300, damping: 30 },
//             opacity: { duration: 0.2 },
//           }}
//           className="relative z-10 w-full h-full flex flex-col justify-center items-start text-white px-8 md:px-16 lg:px-24"
//         >
//           <div className="max-w-6xl mx-auto w-full">
//             {/* Main Heading */}
//             <div className="mb-8">
//               <h1 className="text-4xl md:text-5xl font-bold mb-2 drop-shadow-lg">
//                 Easy Breathing Every Time...
//               </h1>
//               <h2 className="text-3xl md:text-4xl font-extrabold mb-4 drop-shadow-lg">
//                 {currentProduct.name}
//               </h2>
//               <p className="text-lg md:text-xl font-medium mb-2 drop-shadow-md">
//                 {currentProduct.ingredients.map(ing => ing.name).join(' + ')}
//               </p>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//               {/* Left Column - Ingredients with Benefits */}
//               <div className="space-y-6">
//                 <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20">
//                   <h3 className="text-2xl font-bold mb-4 drop-shadow-md text-center">
//                     {currentProduct.tagline}
//                   </h3>
                  
//                   <div className="space-y-4">
//                     {currentProduct.ingredients.map((ingredient, index) => (
//                       <div key={index} className="flex items-start">
//                         <div className="bg-white/20 p-2 rounded-full mr-3 flex-shrink-0 mt-1">
//                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
//                             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                           </svg>
//                         </div>
//                         <div>
//                           <h4 className="font-bold text-lg">{ingredient.name}</h4>
//                           <p className="text-sm opacity-90">➤ {ingredient.benefit}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Right Column - Indications and Product Image */}
//               <div className="space-y-6">
//                 <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20">
//                   <h3 className="text-xl font-bold mb-4 drop-shadow-md">INDICATIONS</h3>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                     {currentProduct.indications.map((indication, i) => (
//                       <div key={i} className="flex items-center">
//                         <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
//                         <span className="text-sm">{indication}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
                
//                 <div className="text-center">
//                   <p className="text-lg font-semibold mb-4 drop-shadow-md">
//                     For Assured Relief from cough & Congestion
//                   </p>
//                   <div className="flex justify-center">
//                     <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm border border-white/20">
//                       <img
//                         src={currentProduct.image}
//                         alt={currentProduct.name}
//                         className="w-40 h-auto rounded-lg"
//                         onError={(e) => {
//                           e.target.style.display = 'none';
//                           e.target.nextSibling.style.display = 'block';
//                         }}
//                       />
//                       {/* Fallback if image fails to load */}
//                       <div className={`w-40 h-40 ${currentProduct.bgColor} rounded-lg flex items-center justify-center text-white text-center text-sm p-2 hidden`}>
//                         {currentProduct.name}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {/* Navigation Buttons */}
//       <button
//         onClick={() => paginate(-1)}
//         className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white/30 text-white hover:bg-white/50 transition-colors backdrop-blur-sm"
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//         </svg>
//       </button>
//       <button
//         onClick={() => paginate(1)}
//         className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white/30 text-white hover:bg-white/50 transition-colors backdrop-blur-sm"
//       >
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//         </svg>
//       </button>

//       {/* Pagination Dots */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
//         {products.map((_, i) => (
//           <div
//             key={i}
//             className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${i === productIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}`}
//             onClick={() => setPage([i, i > productIndex ? 1 : -1])}
//           ></div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Hero;

// // Helper function to wrap array index
// const wrap = (min, max, value) => {
//   const range = max - min;
//   return ((((value - min) % range) + range) % range) + min;
// };


// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { FaCapsules, FaHeartbeat, FaMicroscope } from 'react-icons/fa';
//  import img2 from '../assets/medine.jpg';
// // Sample product data
// const products = [
//   {
//     id: 'amrrac-t',
//     name: 'Amrrac-T Syrup',
//     tagline: 'Right Choice against Wet Cough',
//     description: 'A sugar-free syrup that provides relief from cough and congestion.',
//     ingredients: [
//       { name: 'Ambroxol Hydrochloride', benefit: 'Mucolytic, controls bronchial inflammation', icon: <FaCapsules /> },
//       { name: 'Terbutaline Sulphate', benefit: 'Dilates lungs & clears mucus', icon: <FaCapsules /> },
//       { name: 'Guaiphenesin', benefit: 'Reduces stickiness, facilitates expectoration', icon: <FaCapsules /> },
//     ],
//     indications: ['Bronchial asthma', 'COPD / URTI', 'Pulmonary emphysema', 'Smoking Cough'],
//     image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=60',
//     gradient: 'from-teal-500 via-blue-600 to-indigo-700',
//   },
//   {
//     id: 'vitasave',
//     name: 'Vitasave Syrup',
//     tagline: 'Boosts Body Immunity',
//     description: 'A multivitamin and multimineral supplement for overall health and immunity.',
//     ingredients: [
//       { name: 'Multivitamins', benefit: 'Supports overall health & immunity', icon: <FaHeartbeat /> },
//       { name: 'Minerals', benefit: 'Essential for body functions & bones', icon: <FaHeartbeat /> },
//       { name: 'Antioxidants', benefit: 'Protects cells and supports recovery', icon: <FaHeartbeat /> },
//     ],
//     indications: ['General weakness', 'Low immunity', 'Fatigue'],
//     image: img2,
//     gradient: 'from-green-500 via-teal-600 to-blue-700',
//   },
// ];

// // Framer Motion Variants
// const variants = {
//   enter: (direction) => ({ x: direction > 0 ? 1000 : -1000, opacity: 0 }),
//   center: { x: 0, opacity: 1 },
//   exit: (direction) => ({ x: direction < 0 ? 1000 : -1000, opacity: 0 }),
// };

// // Helper for looping slides
// const wrap = (min, max, value) => {
//   const range = max - min;
//   return ((((value - min) % range) + range) % range) + min;
// };

// const Hero = () => {
//   const [[page, direction], setPage] = useState([0, 0]);
//   const productIndex = wrap(0, products.length, page);

//   const paginate = (newDirection) => setPage([page + newDirection, newDirection]);

//   // Auto-cycle slides every 5s
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPage(([currentPage]) => [currentPage + 1, 1]);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   const currentProduct = products[productIndex];

//   return (
//     <section className="relative w-full h-screen overflow-hidden bg-gray-900">
//       <AnimatePresence initial={false} custom={direction}>
//         {/* Background Layers */}
//         <motion.div
//           key={page + 'bg'}
//           custom={direction}
//           variants={variants}
//           initial="enter"
//           animate="center"
//           exit="exit"
//           transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.5 } }}
//           className="absolute inset-0"
//         >
//           {/* Medical pattern overlay */}
//           <div
//             className="absolute inset-0 opacity-10"
//             style={{
//               backgroundImage: `url("data:image/svg+xml,%3Csvg width='50' height='50' viewBox='0 0 50 50' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='20' y='0' width='10' height='50' fill='%23ffffff'/%3E%3Crect x='0' y='20' width='50' height='10' fill='%23ffffff'/%3E%3C/svg%3E")`,
//               backgroundSize: '50px 50px',
//             }}
//           ></div>

//           {/* Gradient overlay */}
//           <div className={`absolute inset-0 bg-gradient-to-r ${currentProduct.gradient} opacity-70`}></div>
//         </motion.div>

//         {/* Content */}
//         <motion.div
//           key={page}
//           custom={direction}
//           variants={variants}
//           initial="enter"
//           animate="center"
//           exit="exit"
//           transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
//           className="relative z-10 flex flex-col md:flex-row justify-center items-center h-full px-8 md:px-16"
//         >
//           {/* Left - Product Info */}
//           <div className="md:w-1/2 text-white space-y-6">
//             <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">{currentProduct.name}</h1>
//             <h2 className="text-2xl md:text-3xl font-semibold drop-shadow-md">{currentProduct.tagline}</h2>
//             <p className="text-lg opacity-90">{currentProduct.description}</p>

//             <div className="grid grid-cols-1 gap-4 mt-4">
//               {currentProduct.ingredients.map((ing, i) => (
//                 <div key={i} className="flex items-start space-x-3 bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/20">
//                   <div className="text-2xl text-white mt-1">{ing.icon}</div>
//                   <div>
//                     <h3 className="font-bold">{ing.name}</h3>
//                     <p className="text-sm opacity-90">{ing.benefit}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <button className="mt-6 px-6 py-3 bg-white text-gray-900 font-bold rounded-full hover:scale-105 transition-transform">
//               Read More
//             </button>
//           </div>

//           {/* Right - Product Image and Indications */}
//           <div className="md:w-1/2 flex flex-col items-center mt-8 md:mt-0 space-y-6">
//             <img src={currentProduct.image} alt={currentProduct.name} className="w-60 md:w-80 rounded-xl shadow-lg" />

//             <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20 w-full">
//               <h3 className="text-xl font-bold mb-4 text-center">INDICATIONS</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                 {currentProduct.indications.map((ind, i) => (
//                   <div key={i} className="flex items-center">
//                     <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
//                     <span className="text-sm">{ind}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {/* Navigation */}
//       <button
//         onClick={() => paginate(-1)}
//         className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white/30 text-white hover:bg-white/50 transition-colors backdrop-blur-sm"
//       >
//         ❮
//       </button>
//       <button
//         onClick={() => paginate(1)}
//         className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-white/30 text-white hover:bg-white/50 transition-colors backdrop-blur-sm"
//       >
//         ❯
//       </button>

//       {/* Pagination Dots */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
//         {products.map((_, i) => (
//           <div
//             key={i}
//             className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${i === productIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}`}
//             onClick={() => setPage([i, i > productIndex ? 1 : -1])}
//           ></div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Hero;

///fixed ha 20-9
// import React from "react";

// const Hero = () => {
//   return (
//     <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
//       {/* Background pattern */}
//       <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48Y2lyY2xlIGZpbGw9IiMxRTQwNjYiIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
//       {/* Decorative elements */}
//       <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mix-blend-soft-light opacity-20 blur-3xl"></div>
//       <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-soft-light opacity-20 blur-3xl"></div>
      
//       <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           <div className="text-center lg:text-left">
//             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
//               <span className="block">Innovating for</span>
//               <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 mt-2">
//                 Healthier Tomorrows
//               </span>
//             </h1>
//             <p className="mt-6 text-xl text-blue-100 max-w-3xl">
//               Leading the way in pharmaceutical excellence with cutting-edge research, 
//               world-class manufacturing, and a commitment to global wellness.
//             </p>
//             <div className="mt-10 flex flex-col sm:flex-row sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
//               <a
//                 href="#products"
//                 className="px-8 py-4 text-lg font-semibold text-white rounded-lg shadow-lg bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 hover:from-red-600 hover:via-orange-600 hover:to-yellow-600 transition-all duration-300 transform hover:-translate-y-1"
//               >
//                 Explore Our Products
//               </a>
//               <a
//                 href="#contact"
//                 className="px-8 py-4 text-lg font-semibold text-white rounded-lg border-2 border-white/30 hover:border-white transition-all duration-300 bg-white/10 backdrop-blur-sm hover:bg-white/20"
//               >
//                 Contact Us
//               </a>
//             </div>
//           </div>
          
//           <div className="relative">
//             <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
//               <div className="aspect-w-16 aspect-h-9 lg:aspect-h-12 bg-blue-800/50">
//                 <div className="absolute inset-0 flex items-center justify-center p-8">
//                   <div className="text-center text-white">
//                     <div className="inline-block p-6 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 shadow-lg border border-blue-500/30 mb-6">
//                       <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//                       </svg>
//                     </div>
//                     <h3 className="text-2xl font-bold mb-2">WHO-GMP Certified</h3>
//                     <p className="text-blue-200">Meeting the highest standards of pharmaceutical manufacturing</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             {/* Decorative elements */}
//             <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg rotate-12 opacity-20"></div>
//             <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg rotate-12 opacity-20"></div>
//           </div>
//         </div>
//       </div>
      
//       {/* Stats bar at bottom */}
//       <div className="relative bg-gradient-to-r from-red-500 to-orange-500 py-4">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-wrap justify-between items-center text-white text-sm font-medium">
//             <div className="flex items-center mx-4 my-1">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//               </svg>
//               WHO-GMP Certified
//             </div>
//             <div className="flex items-center mx-4 my-1">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
//               </svg>
//               Affordable Medicines
//             </div>
//             <div className="flex items-center mx-4 my-1">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//               </svg>
//               Fast Delivery
//             </div>
//             <div className="flex items-center mx-4 my-1">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
//               </svg>
//               24/7 Support
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;


import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    const particleCount = 30;
    
    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // Create particles (molecules/pills)
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 4 + 2,
        speed: Math.random() * 2 + 1,
        direction: Math.random() * 360,
        color: i % 3 === 0 ? 'rgba(239, 68, 68, 0.7)' : 
               i % 3 === 1 ? 'rgba(249, 115, 22, 0.7)' : 
               'rgba(234, 179, 8, 0.7)',
        type: i % 4 === 0 ? 'pill' : 'molecule'
      });
    }
    
    // Draw particles
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        // Move particle
        particle.x += Math.cos(particle.direction) * particle.speed;
        particle.y += Math.sin(particle.direction) * particle.speed;
        
        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) {
          particle.direction = Math.PI - particle.direction;
        }
        if (particle.y < 0 || particle.y > canvas.height) {
          particle.direction = -particle.direction;
        }
        
        // Draw different shapes based on type
        ctx.beginPath();
        if (particle.type === 'pill') {
          // Draw pill shape
          ctx.fillStyle = particle.color;
          ctx.roundRect(
            particle.x - particle.radius * 2, 
            particle.y - particle.radius, 
            particle.radius * 4, 
            particle.radius * 2, 
            particle.radius
          );
        } else {
          // Draw molecule circle
          ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
        }
        ctx.fill();
        
        // Draw connecting lines between nearby particles
        particles.forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 - distance/500})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });
      
      requestAnimationFrame(draw);
    }
    
    draw();
    
    // Handle resize
    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
      {/* Animated background canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-30"
      />
      
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48Y2lyY2xlIGZpbGw9IiMxRTQwNjYiIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      
      {/* Animated decorative elements */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mix-blend-soft-light opacity-20 blur-3xl animate-pulse-slow"></div>
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-soft-light opacity-20 blur-3xl animate-ping-slow"></div>
      
      {/* Floating molecules */}
      <div className="absolute top-1/4 left-1/4 w-12 h-12">
        <div className="animate-float-slow">
          <div className="w-4 h-4 bg-red-500 rounded-full mx-auto"></div>
          <div className="w-2 h-2 bg-orange-400 rounded-full mx-auto mt-2"></div>
        </div>
      </div>
      
      <div className="absolute top-1/3 right-1/4 w-16 h-16">
        <div className="animate-float-medium">
          <div className="w-3 h-6 bg-yellow-400 rounded-full mx-auto"></div>
        </div>
      </div>
      
      <div className="absolute bottom-1/4 left-1/3 w-14 h-14">
        <div className="animate-float-fast">
          <div className="w-5 h-5 bg-orange-500 rounded-full mx-auto"></div>
          <div className="w-3 h-3 bg-red-400 rounded-full mx-auto mt-1"></div>
        </div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              <span className="block animate-fade-in-down">Innovating for</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 mt-2 animate-gradient">
                Healthier Tomorrows
              </span>
            </h1>
            <p className="mt-6 text-xl text-blue-100 max-w-3xl animate-fade-in-up">
              Leading the way in pharmaceutical excellence with cutting-edge research, 
              world-class manufacturing, and a commitment to global wellness.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
             <Link
  to="/products"
  className="px-8 py-4 text-lg font-semibold text-white rounded-lg shadow-lg bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 hover:from-red-600 hover:via-orange-600 hover:to-yellow-600 transition-all duration-300 transform hover:-translate-y-1 animate-pulse-once"
>
  Explore Our Products
</Link>

<Link
  to="/contact"
  className="px-8 py-4 text-lg font-semibold text-white rounded-lg border-2 border-white/30 hover:border-white transition-all duration-300 bg-white/10 backdrop-blur-sm hover:bg-white/20 animate-bounce-slow"
>
  Contact Us
</Link>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl animate-float-slow">
              <div className="aspect-w-16 aspect-h-9 lg:aspect-h-12 bg-blue-800/50">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="text-center text-white">
                    <div className="inline-block p-6 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 shadow-lg border border-blue-500/30 mb-6 animate-pulse-gentle">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">WHO-GMP Certified</h3>
                    <p className="text-blue-200">Meeting the highest standards of pharmaceutical manufacturing</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Animated decorative elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg rotate-12 opacity-20 animate-spin-slow"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg rotate-12 opacity-20 animate-spin-slow reverse"></div>
          </div>
        </div>
      </div>
      
      {/* Stats bar at bottom */}
      <div className="relative bg-gradient-to-r from-red-500 to-orange-500 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-center text-white text-sm font-medium">
            <div className="flex items-center mx-4 my-1 animate-fade-in-left">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              WHO-GMP Certified
            </div>
            <div className="flex items-center mx-4 my-1 animate-fade-in-left delay-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Affordable Medicines
            </div>
            <div className="flex items-center mx-4 my-1 animate-fade-in-left delay-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Fast Delivery
            </div>
            <div className="flex items-center mx-4 my-1 animate-fade-in-left delay-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              24/7 Support
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.2; }
          50%, 100% { transform: scale(2); opacity: 0; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-gentle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-left {
          0% { opacity: 0; transform: translateX(-20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes bounce-slow {
          0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
          40%, 43% { transform: translateY(-10px); }
          70% { transform: translateY(-5px); }
          90% { transform: translateY(-2px); }
        }
        @keyframes pulse-once {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 4s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 3s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animate-ping-slow { animation: ping-slow 4s cubic-bezier(0, 0, 0.2, 1) infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-slow.reverse { animation-direction: reverse; }
        .animate-pulse-gentle { animation: pulse-gentle 3s ease-in-out infinite; }
        .animate-fade-in-down { animation: fade-in-down 1s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out 0.2s both; }
        .animate-fade-in-left { animation: fade-in-left 0.5s ease-out both; }
        .animate-fade-in-left.delay-100 { animation-delay: 0.1s; }
        .animate-fade-in-left.delay-200 { animation-delay: 0.2s; }
        .animate-fade-in-left.delay-300 { animation-delay: 0.3s; }
        .animate-gradient { 
          background-size: 200% 200%;
          animation: gradient 3s ease infinite; 
        }
        .animate-bounce-slow { animation: bounce-slow 2s infinite; }
        .animate-pulse-once { animation: pulse-once 2s; }
      `}</style>
    </div>
  );
};

export default Hero;

// import React, { useState, useEffect } from "react";
// import img2 from '../assets/IMG-20250914-WA0002.jpg';
// const Hero = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Product images data
//   const products = [
//     {
//       id: "amrrac-t",
//       name: "Amrrac-T Syrup",
//       image: img2,
//       description: "For Assured Relief from cough & Congestion",
//     },
//     {
//       id: "vitasave",
//       name: "Vitasave Syrup",
//          image: img2,
//       description: "Boosts Body Immunity",
//     },
//     {
//       id: "rracpar-sp",
//       name: "Rracpar-SP Tablets",
//         image: img2,
//       description: "Smart Way to Tackle Pain & Inflammation",
//     },
//     {
//       id: "cadmox-9g",
//       name: "Cadmox 9G Softgel Capsules",
//           image: img2,
//       description: "A Stunning Supplement for a Healthy Life",
//     },
//     {
//       id: "rabfrac-ls",
//       name: "Rabfrac-LS Capsules",
//         image: img2,
//       description: "Calm the brain, cool the belly",
//     },
//   ];

//   // Auto-scroll functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) =>
//         prevIndex === products.length - 1 ? 0 : prevIndex + 1
//       );
//     }, 4000); // Change slide every 4 seconds

//     return () => clearInterval(interval);
//   }, [products.length]);

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   const goToPrevSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? products.length - 1 : prevIndex - 1
//     );
//   };

//   const goToNextSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === products.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   return (
//     <div className="relative w-full h-screen overflow-hidden">
//       {/* Slider container */}
//       <div className="relative w-full h-full">
//         {products.map((product, index) => (
//           <div
//             key={product.id}
//             className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
//               index === currentIndex ? "opacity-100" : "opacity-0"
//             }`}
//           >
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-full object-cover"
//             />
//             {/* Overlay with product info */}
//             <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
//               <h3 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
//                 {product.name}
//               </h3>
//               <p className="text-lg md:text-2xl text-gray-200 mt-4 max-w-2xl">
//                 {product.description}
//               </p>
//               <button className="mt-6 px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-600 text-white text-lg rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
//                 Read More
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Navigation arrows */}
//       <button
//         onClick={goToPrevSlide}
//         className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-md transition-all duration-300"
//         aria-label="Previous slide"
//       >
//         ❮
//       </button>
//       <button
//         onClick={goToNextSlide}
//         className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-md transition-all duration-300"
//         aria-label="Next slide"
//       >
//         ❯
//       </button>

//       {/* Indicator dots */}
//       <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
//         {products.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => goToSlide(index)}
//             className={`w-4 h-4 rounded-full transition-all duration-300 ${
//               index === currentIndex ? "bg-white" : "bg-white/50"
//             }`}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Hero;

// import React, { useState, useEffect } from "react";
// import img2 from '../assets/IMG-20250914-WA0002.jpg';

// const Hero = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [readMore, setReadMore] = useState(false);

//   // Product images data
//   const products = [
//     {
//       id: "amrrac-t",
//       name: "Amrrac-T Syrup",
//       image: img2,
//       description: "For Assured Relief from cough & Congestion",
//     },
//     {
//       id: "vitasave",
//       name: "Vitasave Syrup",
//       image: img2,
//       description: "Boosts Body Immunity",
//     },
//     {
//       id: "rracpar-sp",
//       name: "Rracpar-SP Tablets",
//       image: img2,
//       description: "Smart Way to Tackle Pain & Inflammation",
//     },
//     {
//       id: "cadmox-9g",
//       name: "Cadmox 9G Softgel Capsules",
//       image: img2,
//       description: "A Stunning Supplement for a Healthy Life",
//     },
//     {
//       id: "rabfrac-ls",
//       name: "Rabfrac-LS Capsules",
//       image: img2,
//       description: "Calm the brain, cool the belly",
//     },
//   ];

//   // Auto-scroll functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) =>
//         prevIndex === products.length - 1 ? 0 : prevIndex + 1
//       );
//       setReadMore(false); // Reset readMore when slide changes
//     }, 4000); // Change slide every 4 seconds

//     return () => clearInterval(interval);
//   }, [products.length]);

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//     setReadMore(false);
//   };

//   const goToPrevSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? products.length - 1 : prevIndex - 1
//     );
//     setReadMore(false);
//   };

//   const goToNextSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === products.length - 1 ? 0 : prevIndex + 1
//     );
//     setReadMore(false);
//   };

//   return (
//     <div className="relative w-full h-screen overflow-hidden">
//       {/* Slider container */}
//       <div className="relative w-full h-full">
//         {products.map((product, index) => (
//           <div
//             key={product.id}
//             className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
//               index === currentIndex ? "opacity-100" : "opacity-0"
//             }`}
//           >
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-full object-cover"
//             />
//             {/* Overlay with product info on bottom right */}
//             <div className="absolute bottom-6 right-6 bg-black/50 p-6 rounded-lg max-w-sm text-right">
//               <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
//                 {product.name}
//               </h3>
//               <p className="text-base md:text-lg text-gray-200 mt-2">
//                 {readMore
//                   ? product.description
//                   : product.description.length > 50
//                   ? product.description.slice(0, 50) + "..."
//                   : product.description}
//               </p>
//               <button
//                 onClick={() => setReadMore(!readMore)}
//                 className="mt-4 px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
//               >
//                 {readMore ? "Show Less" : "Read More"}
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Navigation arrows */}
//       <button
//         onClick={goToPrevSlide}
//         className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-md transition-all duration-300"
//         aria-label="Previous slide"
//       >
//         ❮
//       </button>
//       <button
//         onClick={goToNextSlide}
//         className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-md transition-all duration-300"
//         aria-label="Next slide"
//       >
//         ❯
//       </button>

//       {/* Indicator dots */}
//       <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
//         {products.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => goToSlide(index)}
//             className={`w-4 h-4 rounded-full transition-all duration-300 ${
//               index === currentIndex ? "bg-white" : "bg-white/50"
//             }`}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Hero;
