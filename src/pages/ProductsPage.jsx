// import React, { useState, useEffect } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import rracLogo from "../assets/rrac-logo.png";
// export default function ProductsPage() {
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [showInquiryModal, setShowInquiryModal] = useState(false);
//   const [inquiryProduct, setInquiryProduct] = useState("");


// const defaultImage = rracLogo;
//   useEffect(() => {
//     // Smooth scroll to top when page loads
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, []);
//  // src/data/products.js


//  const products = [
//   {
//     id: 1,
//     brandName: "RRACPAR Tab",
//     packaging: "10*10",
//     composition: "Aceclofenac 100Mg + Paracetamol 325Mg",
//     category: "Pain Relief",
//     description:
//       "Analgesic and anti-inflammatory combination for effective relief from pain and swelling.",
//     indications:
//       "Rheumatoid arthritis, Osteoarthritis, Ankylosing spondylitis, Dental pain, Post-operative pain",
//     dosage: "One tablet twice daily after meals",
//     sideEffects: "Nausea, Diarrhea, Abdominal pain, Dizziness",
//     precautions:
//       "Avoid in patients with peptic ulcer, renal impairment, or hepatic disease",
//     image: defaultImage,
//   },
//   {
//     id: 2,
//     brandName: "RRACPAR SP Tab",
//     packaging: "10*10",
//     composition:
//       "Aceclofenac 100Mg + Paracetamol 325Mg + Serratiopeptidase 15Mg",
//     category: "Pain Relief",
//     description:
//       "Enhanced pain relief with anti-inflammatory and proteolytic enzyme.",
//     indications:
//       "Pain and inflammation with edema, Post-operative swelling, Trauma",
//     dosage: "One tablet twice daily after meals",
//     sideEffects: "Mild gastrointestinal discomfort, Allergic reactions",
//     precautions: "Use with caution in patients with bleeding disorders",
//     image: defaultImage,
//   },
//   {
//     id: 3,
//     brandName: "RRACPAR ACTIVE Tab",
//     packaging: "10*10",
//     composition:
//       "Aceclofenac 100Mg + Paracetamol 325Mg + Cetirizine 10Mg + Caffeine 25Mg + Phenylephrine 5Mg",
//     category: "Cold & Flu",
//     description:
//       "Multi-action tablet for pain relief with decongestant and antihistamine.",
//     indications: "Cold and flu with body pain, Allergic rhinitis",
//     dosage: "One tablet twice daily",
//     sideEffects: "Drowsiness, Dry mouth, Insomnia (caffeine related)",
//     precautions: "Avoid in hypertensive patients, not for children <12 years",
//     image: defaultImage,
//   },
//   {
//     id: 4,
//     brandName: "RRACPAR SPASM Tab",
//     packaging: "10*10",
//     composition: "Mefenamic Acid (500mg) + Paracetamol (325mg)",
//     category: "Pain Relief",
//     description: "Effective relief from menstrual pain and spasmodic pain.",
//     indications: "Dysmenorrhea, Menstrual cramps, Post-operative pain",
//     dosage: "One tablet three times daily after meals",
//     sideEffects: "Stomach upset, Headache, Dizziness",
//     precautions: "Should be taken with food, avoid alcohol use",
//     image: defaultImage,
//   },
//   {
//     id: 5,
//     brandName: "RRACPAR TH Tab",
//     packaging: "10*10",
//     composition: "Aceclofenac 100Mg + Thiocolchicoside 4Mg",
//     category: "Musculoskeletal",
//     description:
//       "Muscle relaxant with anti-inflammatory for musculoskeletal disorders.",
//     indications: "Back pain, Cervical spondylosis, Sports injuries",
//     dosage: "One tablet twice daily after meals",
//     sideEffects: "Drowsiness, Fatigue, GI upset",
//     precautions: "Avoid alcohol, Use cautiously in liver disorders",
//     image: defaultImage,
//   },
//   {
//     id: 6,
//     brandName: "RRACPAR TH Inj",
//     packaging: "2ML*5",
//     composition: "Thiocolchicoside 4Mg",
//     category: "Musculoskeletal",
//     description: "Injectable muscle relaxant for acute musculoskeletal pain.",
//     indications: "Acute muscle spasms, Severe back pain",
//     dosage:
//       "2ml intramuscular injection once or twice daily (administered by doctor)",
//     sideEffects: "Injection site pain, Dizziness, Hypotension",
//     precautions: "For IM use only, Monitor for allergic reactions",
//     image: defaultImage,
//   },
//   {
//     id: 7,
//     brandName: "RRACPAR GEL Ointment",
//     packaging: "30 Grm",
//     composition: "Diclofenac Gel",
//     category: "Topical",
//     description: "Topical anti-inflammatory gel for quick pain relief.",
//     indications: "Arthritis, Sprains, Strains, Muscle pain",
//     dosage: "Apply thin layer 2-3 times daily on affected area",
//     sideEffects: "Local irritation, Redness, Itching",
//     precautions: "Do not apply on broken skin, Avoid contact with eyes",
//     image: defaultImage,
//   },
//   {
//     id: 8,
//     brandName: "RRACSPAS Tab",
//     packaging: "10*10",
//     composition: "Dicyclomine 20Mg + Paracetamol 325Mg",
//     category: "GI / Antispasmodic",
//     description: "Relief from abdominal cramps and spasmodic pain.",
//     indications: "Irritable bowel syndrome, Abdominal colic",
//     dosage: "One tablet three times daily",
//     sideEffects: "Dry mouth, Blurred vision, Constipation",
//     precautions: "Avoid in glaucoma, urinary retention",
//     image: defaultImage,
//   },
//   {
//     id: 9,
//     brandName: "RRACSPAS MPS Suspension",
//     packaging: "170 ML",
//     composition: "Antacid + Anti-Flatulent + Dicyclomine",
//     category: "GI / Antacid",
//     description:
//       "Relief from acidity, indigestion, and abdominal spasms in liquid form.",
//     indications: "Acid reflux, Gastritis, Bloating",
//     dosage: "2 teaspoons after meals",
//     sideEffects: "Constipation, Mild drowsiness",
//     precautions: "Shake well before use, Not for children under 6 years",
//     image: defaultImage,
//   },
//   {
//     id: 10,
//     brandName: "RRACDROPS",
//     packaging: "15 ML",
//     composition: "Multivitamin Drops",
//     category: "Supplements",
//     description: "Vitamin supplement for infants and children.",
//     indications: "Vitamin deficiencies, Growth support",
//     dosage: "As prescribed by pediatrician",
//     sideEffects: "Rare — mild nausea or allergy",
//     precautions: "Do not exceed recommended dose",
//     image: defaultImage,
//   },
//   {
//     id: 11,
//     brandName: "RRACVIT-Z Syrup",
//     packaging: "200 ML",
//     composition: "Multivitamin + Zinc Syrup",
//     category: "Supplements",
//     description:
//       "Fortified multivitamin syrup with zinc for immunity and overall health.",
//     indications: "General weakness, Immunity boost",
//     dosage: "1–2 teaspoons daily",
//     sideEffects: "Mild stomach upset",
//     precautions: "Store in cool, dry place",
//     image: defaultImage,
//   },
//   {
//     id: 12,
//     brandName: "RRACVIT Tab",
//     packaging: "10*10",
//     composition: "Multivitamin + Multimineral Tablets",
//     category: "Supplements",
//     description:
//       "Daily multivitamin supplement for overall energy and wellness.",
//     indications: "Vitamin deficiency, Weakness, Fatigue",
//     dosage: "One tablet daily",
//     sideEffects: "Mild GI upset",
//     precautions: "Take after meals for better absorption",
//     image: defaultImage,
//   },
//   {
//     id: 13,
//     brandName: "RRACFER-XT Tab",
//     packaging: "10*10",
//     composition: "Ferrous Ascorbate + Folic Acid + Zinc",
//     category: "Supplements",
//     description: "Iron supplement for anemia with added folic acid and zinc.",
//     indications: "Iron deficiency anemia, Pregnancy anemia",
//     dosage: "One tablet daily",
//     sideEffects: "Constipation, Black stools",
//     precautions: "Take with water, not with milk/tea",
//     image: defaultImage,
//   },
//   {
//     id: 14,
//     brandName: "RRACCAL-D3 Tab",
//     packaging: "10*10",
//     composition: "Calcium Carbonate + Vitamin D3",
//     category: "Supplements",
//     description: "Bone health supplement with calcium and vitamin D3.",
//     indications: "Osteoporosis, Calcium deficiency",
//     dosage: "One tablet daily after meals",
//     sideEffects: "Mild constipation, Gas",
//     precautions: "Maintain hydration, Avoid overdose",
//     image: defaultImage,
//   },
//   {
//     id: 15,
//     brandName: "RRACZYME Syrup",
//     packaging: "200 ML",
//     composition: "Digestive Enzymes Syrup",
//     category: "GI / Digestive",
//     description: "Helps in digestion and improves appetite.",
//     indications: "Indigestion, Bloating, Loss of appetite",
//     dosage: "2 teaspoons after meals",
//     sideEffects: "Rare — nausea, loose stools",
//     precautions: "Shake well before use",
//     image: defaultImage,
//   },
//   {
//     id: 16,
//     brandName: "RRACZYME Drops",
//     packaging: "15 ML",
//     composition: "Digestive Enzymes Drops",
//     category: "GI / Digestive",
//     description: "Digestive enzyme drops for infants and children.",
//     indications: "Infant colic, Indigestion",
//     dosage: "As directed by pediatrician",
//     sideEffects: "Rare — gas, diarrhea",
//     precautions: "Do not exceed pediatric dose",
//     image: defaultImage,
//   },
//   {
//     id: 17,
//     brandName: "RRACMOX Cap",
//     packaging: "10*10",
//     composition: "Amoxycillin 500Mg",
//     category: "Antibiotics",
//     description: "Broad-spectrum antibiotic for bacterial infections.",
//     indications: "Respiratory tract infections, ENT infections",
//     dosage: "One capsule three times daily",
//     sideEffects: "Diarrhea, Rash, Nausea",
//     precautions: "Complete full course, Avoid in penicillin allergy",
//     image: defaultImage,
//   },
//   {
//     id: 18,
//     brandName: "RRACMOX-CV 625 Tab",
//     packaging: "10*6",
//     composition: "Amoxycillin 500Mg + Clavulanic Acid 125Mg",
//     category: "Antibiotics",
//     description:
//       "Antibiotic combination effective against resistant bacterial infections.",
//     indications: "Respiratory, Urinary, Skin infections",
//     dosage: "One tablet twice daily after meals",
//     sideEffects: "Diarrhea, Stomach upset",
//     precautions: "Take with food, Complete prescribed course",
//     image: defaultImage,
//   },
//   {
//     id: 19,
//     brandName: "RRACAZI 500 Tab",
//     packaging: "10*3",
//     composition: "Azithromycin 500Mg",
//     category: "Antibiotics",
//     description: "Macrolide antibiotic with broad coverage.",
//     indications: "Throat infection, Typhoid, Pneumonia",
//     dosage: "One tablet daily for 3–5 days",
//     sideEffects: "Diarrhea, Abdominal cramps",
//     precautions: "Take 1 hour before or 2 hours after food",
//     image: defaultImage,
//   },
//   {
//     id: 20,
//     brandName: "RRACCIN-DS Suspension",
//     packaging: "60 ML",
//     composition: "Cefixime Oral Suspension",
//     category: "Antibiotics",
//     description:
//       "Antibiotic suspension for pediatric bacterial infections.",
//     indications: "Pediatric RTIs, UTIs",
//     dosage: "As per body weight, prescribed by doctor",
//     sideEffects: "Loose stools, Rash",
//     precautions: "Shake well before use",
//     image: defaultImage,
//   },
//   {
//     id: 21,
//     brandName: "RRACLOX Cap",
//     packaging: "10*10",
//     composition: "Cloxacillin 500Mg",
//     category: "Antibiotics",
//     description:
//       "Antibiotic effective against staphylococcal infections.",
//     indications: "Skin infections, Bone infections",
//     dosage: "One capsule four times daily",
//     sideEffects: "Nausea, Diarrhea",
//     precautions: "Take on empty stomach, Complete course",
//     image: defaultImage,
//   },
//   {
//     id: 22,
//     brandName: "RRACLOX-LB Cap",
//     packaging: "10*10",
//     composition: "Cloxacillin + Lactic Acid Bacillus",
//     category: "Antibiotics + Probiotic",
//     description:
//       "Antibiotic with probiotic support to prevent diarrhea.",
//     indications: "Skin, Bone, and Respiratory infections",
//     dosage: "One capsule three times daily",
//     sideEffects: "Loose motions, Gas",
//     precautions: "Do not crush or chew",
//     image: defaultImage,
//   },
//   {
//     id: 23,
//     brandName: "RRACCEF 200 Tab",
//     packaging: "10*10",
//     composition: "Cefixime 200Mg",
//     category: "Antibiotics",
//     description:
//       "Broad-spectrum cephalosporin antibiotic for multiple infections.",
//     indications: "Typhoid, Urinary tract infection, Respiratory infection",
//     dosage: "One tablet twice daily",
//     sideEffects: "Loose stools, Headache",
//     precautions: "Take with or without food",
//     image: defaultImage,
//   },
//   {
//     id: 24,
//     brandName: "RRACPRED Tab",
//     packaging: "10*10",
//     composition: "Prednisolone 10Mg",
//     category: "Steroid",
//     description:
//       "Corticosteroid used for inflammation and autoimmune conditions.",
//     indications: "Asthma, Allergy, Rheumatoid arthritis",
//     dosage: "As prescribed by physician",
//     sideEffects: "Weight gain, Mood changes, Increased sugar",
//     precautions: "Do not stop suddenly, Taper gradually",
//     image: defaultImage,
//   },
//   {
//     id: 25,
//     brandName: "RRACNAC 600 Tab",
//     packaging: "10*10",
//     composition: "N-Acetylcysteine 600Mg",
//     category: "Respiratory / Supplement",
//     description:
//       "Mucolytic and antioxidant, supports lung health and detoxification.",
//     indications: "Chronic bronchitis, COPD, Liver protection",
//     dosage: "One tablet once or twice daily",
//     sideEffects: "Nausea, Vomiting, Rash",
//     precautions: "Use cautiously in asthma",
//     image: defaultImage,
//   },
//   {
//     id: 26,
//     brandName: "RRACMONT-L Tab",
//     packaging: "10*10",
//     composition: "Montelukast 10Mg + Levocetirizine 5Mg",
//     category: "Respiratory / Anti-Allergic",
//     description: "Combination for allergy and asthma management.",
//     indications: "Allergic rhinitis, Asthma prophylaxis",
//     dosage: "One tablet daily at bedtime",
//     sideEffects: "Drowsiness, Headache",
//     precautions: "Avoid alcohol, May cause dizziness",
//     image: defaultImage,
//   },
// ];


//   const categories = [
//     { id: "all", name: "All Products", icon: "📦" },
//     { id: "pain", name: "Pain Management", icon: "😣" },
//     { id: "gi", name: "Gastrointestinal", icon: "🤢" },
//     { id: "respiratory", name: "Respiratory", icon: "🌬️" },
//     { id: "antibiotics", name: "Antibiotics", icon: "💊" },
//     { id: "vitamins", name: "Vitamins & Supplements", icon: "🍊" },
//     { id: "musculoskeletal", name: "Musculoskeletal", icon: "💪" },
//     { id: "cold", name: "Cold & Cough", icon: "🤧" },
//     { id: "neurology", name: "Neurology", icon: "🧠" },
//     { id: "wellness", name: "Wellness", icon: "🌿" },
//     { id: "topical", name: "Topical", icon: "🧴" },
//     { id: "bone", name: "Bone Health", icon: "🦴" }
//   ];

//   const filteredProducts = products.filter(product => {
//     const matchesCategory = activeCategory === "all" || product.category === activeCategory;
//     const matchesSearch = product.brandName.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                          product.composition.toLowerCase().includes(searchTerm.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   const openProductDetail = (product) => {
//     setSelectedProduct(product);
//   };

//   const openInquiryModal = (productName = "") => {
//     setInquiryProduct(productName);
//     setShowInquiryModal(true);
//   };

//   const closeModals = () => {
//     setSelectedProduct(null);
//     setShowInquiryModal(false);
//     setInquiryProduct("");
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />
      
//       {/* Hero Section */}
//       <section className="relative py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-rracBlue text-white">
//         <div className="absolute inset-0 bg-black opacity-30"></div>
//         <div 
//           className="absolute inset-0 bg-cover bg-center"
//           style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8cGhhcm1hY2V1dGljYWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=1600&q=60)' }}
//         ></div>
//         <div className="container mx-auto px-4 relative z-10">
//           <div className="max-w-3xl mx-auto text-center">
//             <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Products</h1>
//             <p className="text-xl md:text-2xl font-light">
//               High-quality pharmaceutical products across multiple therapeutic categories
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Products Introduction */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-rracBlue mb-6">Comprehensive Pharmaceutical Portfolio</h2>
//             <p className="text-lg text-rracBlack mb-6">
//               RRAC Healthcare offers 25+ high-quality pharmaceutical products formulated to address 
//               diverse healthcare needs. Our products are manufactured following WHO-GMP guidelines 
//               and undergo rigorous quality control processes.
//             </p>
//             <p className="text-lg text-rracBlack">
//               From pain management to respiratory care, gastrointestinal treatments to nutritional 
//               supplements, our portfolio covers a wide spectrum of therapeutic areas.
//             </p>
//           </div>

//           {/* Stats Section */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-rracBlue mb-2">25+</div>
//               <div className="font-semibold text-rracBlack">Products</div>
//             </div>
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-rracBlue mb-2">12</div>
//               <div className="font-semibold text-rracBlack">Therapeutic Categories</div>
//             </div>
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-rracBlue mb-2">100%</div>
//               <div className="font-semibold text-rracBlack">Quality Tested</div>
//             </div>
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-rracBlue mb-2">15+</div>
//               <div className="font-semibold text-rracBlack">Years Experience</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Search and Filter Section */}
//       <section className="py-8 bg-blue-50">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
//             <div className="w-full md:w-1/3">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search products..."
//                   className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rracBlue focus:border-transparent"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="none" stroke="currentColor" view极="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 极 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//               </div>
//             </div>
            
//             <div className="w-full md:w-2/3">
//               <div className="flex flex-wrap gap-2">
//                 {categories.map(category => (
//                   <button
//                     key={category.id}
//                     onClick={() => setActiveCategory(category.id)}
//                     className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center ${
//                       activeCategory === category.id 
//                         ? 'bg-rracBlue text-white' 
//                         : 'bg-white text-rracBlue hover:bg-blue-100'
//                     }`}
//                   >
//                     <span className="mr-2">{category.icon}</span>
//                     {category.name}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Products Grid */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           {filteredProducts.length === 0 ? (
//             <div className="text-center py-12">
//               <p className="text-rracBlack text-lg">No products found matching your criteria.</p>
//               <button 
//                 onClick={() => {
//                   setActiveCategory("all");
//                   setSearchTerm("");
//                 }}
//                 className="mt-4 text-rracBlue hover:underline"
//               >
//                 Clear filters
//               </button>
//             </div>
//           ) : (
//             <>
//               <div className="flex justify-between items-center mb-8">
//                 <h2 className="text-2xl font-bold text-rracBlue">
//                   {activeCategory === "all" ? "All Products" : categories.find(c => c.id === activeCategory)?.name}
//                 </h2>
//                 <p className="text-rracBlack">{filteredProducts.length} products found</p>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {filteredProducts.map((product) => (
//                   <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
//                     <div className="h-48 overflow-hidden">
//                       <img 
//                         src={product.image} 
//                         alt={product.brandName}
//                         className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
//                       />
//                     </div>
//                     <div className="p-6">
//                       <div className="flex justify-between items-start mb-4">
//                         <h3 className="text-xl font-bold text-rracBlue">{product.brandName}</h3>
//                         <span className="bg-blue-100 text-rracBlue text-xs px-2 py-1 rounded-full">
//                           {product.packaging}
//                         </span>
//                       </div>
                      
//                       <p className="text-rracBlack text-sm mb-4 line-clamp-2">{product.description}</p>
                      
//                       <div className="mb-6">
//                         <h4 className="text-sm font-semibold text-rracBlue mb-2">Composition:</h4>
//                         <p className="text-rracBlack text-sm line-clamp-2">{product.composition}</p>
//                       </div>
                      
//                       <div className="flex space-x-3">
//                         <button 
//                           onClick={() => openProductDetail(product)}
//                           className="flex-1 bg-rracBlue text-white py-2 px-4 rounded-lg text-sm hover:bg-blue-800 transition-colors"
//                         >
//                           View Details
//                         </button>
//                         <button 
//                           onClick={() => openInquiryModal(product.brandName)}
//                           className="flex-1 border border-rracBlue text-rracBlue py-2 px-4 rounded-lg text-sm hover:bg-blue-50 transition-colors"
//                         >
//                           Inquiry
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           )}
//         </div>
//       </section>

//       {/* Product Detail Modal */}
//       {selectedProduct && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-y-auto">
//             <div className="sticky top-0 bg-white p-4 border-b border-gray-200 flex justify-between items-center">
//               <h3 className="text-xl font-bold text-rracBlue">{selectedProduct.brandName}</h3>
//               <button onClick={closeModals} className="text-gray-500 hover:text-gray-700">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             </div>
            
//             <div className="p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 <div>
//                   <img 
//                     src={selectedProduct.image} 
//                     alt={selectedProduct.brandName}
//                     className="w-full h-64 object-cover rounded-lg"
//                   />
//                 </div>
                
//                 <div>
//                   <div className="mb-6">
//                     <h4 className="text-sm font-semibold text-rracBlue mb-2">Packaging:</h4>
//                     <p className="text-rracBlack">{selectedProduct.packaging}</p>
//                   </div>
                  
//                   <div className="mb-6">
//                     <h4 className="text-sm font-semibold text-rracBlue mb-2">Composition:</h4>
//                     <p className="text-rracBlack">{selectedProduct.composition}</p>
//                   </div>
                  
//                   <div className="mb-6">
//                     <h4 className="text-sm font-semibold text-rracBlue mb-2">Description:</h4>
//                     <p className="text-rracBlack">{selectedProduct.description}</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
//                 <div>
//                   <h4 className="text-sm font-semibold text-rracBlue mb-2">Indications:</h4>
//                   <p className="text-rracBlack">{selectedProduct.indications}</p>
//                 </div>
                
//                 <div>
//                   <h4 className="text-sm font-semibold text-rracBlue mb-2">Dosage:</h4>
//                   <p className="text-rracBlack">{selectedProduct.dosage}</p>
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
//                 <div>
//                   <h4 className="text-sm font-semibold text-rracBlue mb-2">Side Effects:</h4>
//                   <p className="text-rracBlack">{selectedProduct.sideEffects}</p>
//                 </div>
                
//                 <div>
//                   <h4 className="text-sm font-semibold text-rracBlue mb-2">Precautions:</h4>
//                   <p className="text-rracBlack">{selectedProduct.precautions}</p>
//                 </div>
//               </div>
              
//               <div className="mt-8 flex justify-center">
//                 <button 
//                   onClick={() => openInquiryModal(selectedProduct.brandName)}
//                   className="bg-rracRed text-white py-3 px-8 rounded-lg hover:bg-red-700 transition-colors font-semibold"
//                 >
//                   Request Product Information
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Inquiry Modal */}
//       {showInquiryModal && (
//         <div className="fixed  h-10 inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-xl max-w-md w-full">
//             <div className="p-6 border-b border-gray-200">
//               <h3 className="text-xl font-bold text-rracBlue">Product Inquiry</h3>
//               <p className="text-rracBlack mt-1">Request information about {inquiryProduct || "our products"}</p>
//             </div>
            
//             <div className="p-6">
//               <form className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium text-rracBlack mb-1">Product Name</label>
//                   <input 
//                     type="text" 
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rracBlue focus:border-transparent"
//                     value={inquiryProduct}
//                     readOnly
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-rracBlack mb-1">Your Name *</label>
//                   <input 
//                     type="text" 
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rracBlue focus:border-transparent"
//                     placeholder="Enter your full name"
//                     required
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-rracBlack mb-1">Email Address *</label>
//                   <input 
//                     type="email" 
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rracBlue focus:border-transparent"
//                     placeholder="Enter your email address"
//                     required
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-rracBlack mb-1">Phone Number</label>
//                   <input 
//                     type="tel" 
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rracBlue focus:border-transparent"
//                     placeholder="Enter your phone number"
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-rracBlack mb-1">Company Name</label>
//                   <input 
//                     type="text" 
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rracBlue focus:border-transparent"
//                     placeholder="Enter your company name"
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-rracBlack mb-1">Message *</label>
//                   <textarea 
//                     rows="4" 
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rracBlue focus:border-transparent"
//                     placeholder="Tell us about your requirements"
//                     required
//                   ></textarea>
//                 </div>
                
//                 <div className="flex space-x-4 pt-4">
//                   <button 
//                     type="button"
//                     onClick={closeModals}
//                     className="flex-1 border border-gray-300 text-rracBlack py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
//                   >
//                     Cancel
//                   </button>
//                   <button 
//                     type="submit"
//                     className="flex-1 bg-rracBlue text-white py-2 px-4 rounded-lg hover:bg-blue-800 transition-colors"
//                   >
//                     Submit Inquiry
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Therapeutic Categories */}
//       <section className="py-16 bg-blue-50">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-center text-rracBlue mb-12">Therapeutic Categories</h2>
          
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
//             {categories.filter(c => c.id !== "all").map(category => (
//               <div 
//                 key={category.id}
//                 className="bg-white p-6 rounded-xl text-center cursor-pointer hover:shadow-md transition-shadow"
//                 onClick={() => setActiveCategory(category.id)}
//               >
//                 <div className="text-2xl mb-3">{category.icon}</div>
//                 <h3 className="text-sm font-semibold text-rracBlue">{category.name}</h3>
//                 <p className="text-xs text-rracBlack mt-1">
//                   {products.filter(p => p.category === category.id).length} products
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Quality Assurance */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-rracBlue mb-6">Quality Assurance</h2>
//             <p className="text-lg text-rracBlack mb-8">
//               All our products are manufactured in WHO-GMP certified facilities and undergo 
//               rigorous quality control processes to ensure safety, efficacy, and consistency.
//             </p>
            
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-rracGold/20 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-rracGold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-rracBlue">WHO-GMP Certified</h3>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-rracRed/20 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-rracRed" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-rracBlue">Quality Testing</h3>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-rracBlue/20 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-rracBlue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-rracBlue">Regulatory Compliance</h3>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-rracGold/20 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-rracGold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-rracBlue">Fast Delivery</h3>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-rracBlue text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold mb-6">Interested in Our Products?</h2>
//           <p className="text-xl mb-8 max-w-3xl mx-auto">
//             Contact our team for product information, pricing, or to place an order. We offer competitive 
//             pricing and reliable supply chain management.
//           </p>
          
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <button 
//               onClick={() => openInquiryModal("")}
//               className="bg-rracGold text-rracBlue font-bold py-3 px-8 rounded-lg hover:bg-rracGold/90 transition-colors"
//             >
//               Request Product Catalog
//             </button>
//             <button 
//               onClick={() => openInquiryModal("General Inquiry")}
//               className="border border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors"
//             >
//               Contact Sales Team
//             </button>
//           </div>
//         </div>
//       </section>

//       <Footer />
      
//       {/* Add custom styles for the color scheme */}
//       <style jsx>{`
//         :root {
//           --rracRed: #e63946;
//           --rracGold: #fca311;
//           --rracBlue: #1d3557;
//           --rracBlack: #333333;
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
        
//         .text-rracBlack { color: #333333; }
        
//         .line-clamp-2 {
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import rracLogo from "../assets/rrac-logo.png";

// export default function ProductsPage() {
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [showInquiryModal, setShowInquiryModal] = useState(false);
//   const [inquiryProduct, setInquiryProduct] = useState("");

//   const defaultImage = rracLogo;

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, []);

//   // Your real data implementation
//   const productsData = [
//     {
//       SrNo: 1,
//       BrandName: "RRACPAR Tab",
//       Packing: "10*10",
//       Composition: "Aceclofenac 100Mg + Paracetamol 325Mg",
//       Category: "NSAID + Analgesic",
//       Indications: ["Osteoarthritis", "Rheumatoid arthritis", "Musculoskeletal pain"],
//       KeyBenefits: ["Dual pain relief", "Anti-inflammatory action", "Safe for long-term use"],
//       Description: "RRACPAR Tab combines Aceclofenac and Paracetamol to provide effective relief from joint and muscle pain with minimal gastric irritation."
//     },
//     {
//       SrNo: 2,
//       BrandName: "RRACPAR SP Tab",
//       Packing: "10*10",
//       Composition: "Aceclofenac 100Mg + Paracetamol 325Mg + Serratiopeptidase 15Mg",
//       Category: "NSAID + Analgesic + Enzyme",
//       Indications: ["Soft tissue injury", "Post-operative swelling", "Arthritis"],
//       KeyBenefits: ["Reduces inflammation", "Speeds up healing", "Minimizes edema"],
//       Description: "Enhanced triple-action formula for pain, inflammation, and tissue repair—ideal for post-surgical and orthopedic recovery."
//     },
//     {
//       SrNo: 3,
//       BrandName: "RRACPAR ACTIVE Tab",
//       Packing: "10*10",
//       Composition: "Aceclofenac 100Mg + Paracetamol 325Mg + Cetirizine 10Mg + Caffeine 25Mg + Phenylephrine 5Mg",
//       Category: "Multi-symptom Relief",
//       Indications: ["Sinusitis", "Cold & flu", "Headache"],
//       KeyBenefits: ["Decongests", "Relieves pain", "Reduces allergy symptoms"],
//       Description: "A comprehensive solution for cold-related discomfort—targets pain, congestion, and allergic reactions in one tablet."
//     },
//     {
//       SrNo: 4,
//       BrandName: "RRACPAR SPASM Tab",
//       Packing: "10*10",
//       Composition: "Mefenamic Acid 500mg + Paracetamol 325mg",
//       Category: "NSAID + Antipyretic",
//       Indications: ["Menstrual cramps", "Fever", "Muscle pain"],
//       KeyBenefits: ["Fast relief from spasms", "Reduces fever", "Safe for gynecological use"],
//       Description: "RRACPAR SPASM is specially formulated to relieve painful spasms and fever, particularly effective in dysmenorrhea."
//     },
//     {
//       SrNo: 5,
//       BrandName: "RRACPAR TH Tab",
//       Packing: "10*10",
//       Composition: "Aceclofenac 100Mg + Thiocolchicoside 4Mg",
//       Category: "NSAID + Muscle Relaxant",
//       Indications: ["Back pain", "Sciatica", "Muscle stiffness"],
//       KeyBenefits: ["Relaxes muscles", "Reduces inflammation", "Improves mobility"],
//       Description: "Combines anti-inflammatory and muscle-relaxing properties to treat painful musculoskeletal conditions."
//     },
//     {
//       SrNo: 6,
//       BrandName: "RRACPAR TH Inj",
//       Packing: "2ML*5",
//       Composition: "Thiocolchicoside 4Mg",
//       Category: "Injectable Muscle Relaxant",
//       Indications: ["Acute muscle spasms", "Post-traumatic stiffness"],
//       KeyBenefits: ["Fast onset", "Neuromuscular relief", "Convenient injectable format"],
//       Description: "Quick-relief injectable for severe muscle spasms and post-injury stiffness."
//     },
//     {
//       SrNo: 7,
//       BrandName: "RRACPAR GEL Ointment",
//       Packing: "30 Grm",
//       Composition: "Diclofenac Gel",
//       Category: "Topical NSAID",
//       Indications: ["Joint pain", "Sprains", "Sports injuries"],
//       KeyBenefits: ["Localized pain relief", "Non-greasy", "Quick absorption"],
//       Description: "A fast-acting topical gel for targeted relief from inflammation and pain."
//     },
//     {
//       SrNo: 8,
//       BrandName: "RRACPAR AQ Inj",
//       Packing: "1ML*10",
//       Composition: "Diclofenac injection 75 Mg Aqua",
//       Category: "Injectable NSAID",
//       Indications: ["Severe pain", "Post-operative inflammation"],
//       KeyBenefits: ["Rapid pain control", "Aqueous base", "Safe for IM use"],
//       Description: "Water-based Diclofenac injection for quick and effective pain management."
//     },
//     {
//       SrNo: 9,
//       BrandName: "RABRRAC DSR",
//       Packing: "10*10",
//       Composition: "Rabeprazole Sodium 20Mg + Domperidone 30Mg",
//       Category: "Gastrointestinal",
//       Indications: ["GERD", "Acid reflux", "Heartburn"],
//       KeyBenefits: ["Suppresses acid", "Improves gastric motility", "Relieves bloating"],
//       Description: "Dual-action capsule for fast and sustained relief from acid reflux and indigestion."
//     },
//     {
//       SrNo: 10,
//       BrandName: "RRABRRAC LS",
//       Packing: "10*10",
//       Composition: "Rabeprazole Sodium 20Mg + Levosulpiride 75Mg",
//       Category: "Gastrointestinal",
//       Indications: ["Gastroparesis", "Functional dyspepsia"],
//       KeyBenefits: ["Improves digestion", "Relieves bloating", "No food interaction"],
//       Description: "Advanced GI support for patients with delayed gastric emptying and persistent dyspepsia."
//     },
//     {
//       SrNo: 11,
//       BrandName: "AMRRAC T Syp",
//       Packing: "100 ML",
//       Composition: "Ambroxol 15 Mg + Terbutaline 1.25 Mg + Guaiphenesin 50 Mg + Menthol 2.5 Mg",
//       Category: "Respiratory Syrup",
//       Indications: ["Wet cough", "Bronchitis", "COPD"],
//       KeyBenefits: ["Loosens mucus", "Opens airways", "Soothes throat"],
//       Description: "A powerful expectorant and bronchodilator combo for productive cough and chest congestion."
//     },
//     {
//       SrNo: 12,
//       BrandName: "RRACDYL Syp",
//       Packing: "100 ML",
//       Composition: "Dextromethorphan 15 MG + Chlorpheniramine 2 MG + Phenylephrine 5 MG",
//       Category: "Cold & Cough Syrup",
//       Indications: ["Dry cough", "Allergic rhinitis", "Nasal congestion"],
//       KeyBenefits: ["Suppresses cough", "Relieves allergy", "Clears nasal passages"],
//       Description: "Triple-action formula for dry cough, allergy, and cold symptoms."
//     },
//     {
//       SrNo: 13,
//       BrandName: "RRACZYME SYP",
//       Packing: "200 ML",
//       Composition: "Digestive Enzyme With B Complex",
//       Category: "Digestive Health",
//       Indications: ["Indigestion", "Flatulence", "Vitamin B deficiency"],
//       KeyBenefits: ["Improves digestion", "Boosts metabolism", "Supports gut health"],
//       Description: "A digestive tonic enriched with B vitamins for complete gastrointestinal support."
//     },
//     {
//       SrNo: 14,
//       BrandName: "VITASAVE Syp",
//       Packing: "200 ML",
//       Composition: "Multivitamin, Multi minerals & Antioxidant",
//       Category: "Immunity Booster",
//       Indications: ["Fatigue", "Low immunity", "Recovery phase"],
//       KeyBenefits: ["Boosts immunity", "Improves energy", "Sugar-free"],
//       Description: "Comprehensive multivitamin syrup for all age groups—supports immunity and recovery."
//     },
//     {
//       SrNo: 15,
//       BrandName: "CADMOX 9G Cap",
//       Packing: "1*10*10",
//       Composition: "Ginseng, Green Tea, Grape Seed, Ginkgo, Garlic, Guggul, Ginger, Lycopene, Omega-3, Amino Acids, Methylcobalamin, Vitamins, Minerals, L-Carnitine, Trace Elements",
//       Category: "Antioxidant & Wellness",
//       Indications: ["General fatigue", "Cardiovascular health", "Mental alertness"],
//       KeyBenefits: ["Rich antioxidant profile", "Supports heart & brain", "Improves stamina"],
//       Description: "A premium wellness capsule with 9 powerful herbal and nutritional ingredients for holistic health."
//     },
//     {
//       SrNo: 16,
//       BrandName: "METLAY OD Cap",
//       Packing: "1*10*10",
//       Composition: "Methylcobalamin 1500 mcg + Alpha Lipoic Acid 100mg + Pyridoxine 3Mg + Folic Acid 1.5Mg + Thiamine 10Mg",
//       Category: "Neuroprotective Supplement",
//       Indications: ["Diabetic neuropathy", "Peripheral nerve disorders", "Fatigue"],
//       KeyBenefits: ["Improves nerve conduction", "Antioxidant protection", "Supports neurotransmitter synthesis"],
//       Description: "METLAY OD is a potent neuro-supportive capsule designed to restore nerve function, reduce oxidative stress, and aid recovery in neuropathic conditions."
//     },
//     {
//       SrNo: 17,
//       BrandName: "RRAC D3 Softgel Cap",
//       Packing: "8*10",
//       Composition: "Cholecalciferol 60,000 IU",
//       Category: "Vitamin D Supplement",
//       Indications: ["Vitamin D deficiency", "Bone health", "Immune support"],
//       KeyBenefits: ["Boosts calcium absorption", "Strengthens bones", "Improves immunity"],
//       Description: "RRAC D3 Softgel delivers high-dose Vitamin D3 in a convenient softgel format to support bone density and immune resilience."
//     },
//     {
//       SrNo: 18,
//       BrandName: "RRAC D3 NANO",
//       Packing: "5 ML*4",
//       Composition: "Cholecalciferol 60,000 IU",
//       Category: "Nano Vitamin D",
//       Indications: ["Vitamin D deficiency", "Osteopenia", "General wellness"],
//       KeyBenefits: ["Nano-form for better absorption", "Convenient liquid dose", "Supports bone metabolism"],
//       Description: "RRAC D3 NANO offers nano-emulsified Vitamin D3 for superior bioavailability and faster correction of deficiency."
//     },
//     {
//       SrNo: 19,
//       BrandName: "CEFRRAC O Tab",
//       Packing: "10*10",
//       Composition: "Cefixime 200 Mg + Ofloxacin 200 Mg",
//       Category: "Antibiotic Combination",
//       Indications: ["UTI", "Respiratory infections", "Typhoid"],
//       KeyBenefits: ["Broad-spectrum coverage", "Effective against Gram+ and Gram- bacteria", "Dual action antibiotic"],
//       Description: "CEFRRAC O is a powerful antibiotic duo that targets resistant infections with enhanced efficacy and safety."
//     },
//     {
//       SrNo: 20,
//       BrandName: "LEVORRAC M Tab",
//       Packing: "10*10",
//       Composition: "Levocetirizine 5Mg + Montelukast 10Mg",
//       Category: "Anti-allergic & Anti-asthmatic",
//       Indications: ["Allergic rhinitis", "Asthma", "Seasonal allergies"],
//       KeyBenefits: ["Relieves sneezing & congestion", "Prevents bronchospasm", "Non-sedating antihistamine"],
//       Description: "LEVORRAC M provides dual relief from allergy and asthma symptoms, improving respiratory comfort and quality of life."
//     },
//     {
//       SrNo: 21,
//       BrandName: "AZITRON 500",
//       Packing: "1*5*10",
//       Composition: "Azithromycin 500 Mg",
//       Category: "Macrolide Antibiotic",
//       Indications: ["Throat infection", "Skin infection", "Pneumonia"],
//       KeyBenefits: ["Once-daily dosing", "Broad-spectrum antibacterial", "Well-tolerated"],
//       Description: "AZITRON 500 is a trusted macrolide antibiotic with convenient dosing and high efficacy against respiratory and skin infections."
//     },
//     {
//       SrNo: 22,
//       BrandName: "CEFRRAC CV 50 Dry Syp",
//       Packing: "Dry Syp",
//       Composition: "Cefpodoxime Proxetil 50 Mg + Clavulanic Acid 31.25Mg",
//       Category: "Pediatric Antibiotic",
//       Indications: ["Pharyngitis", "Otitis media", "Skin infections"],
//       KeyBenefits: ["Safe for children", "Beta-lactamase protection", "Broad-spectrum efficacy"],
//       Description: "CEFRRAC CV 50 is a pediatric-friendly antibiotic syrup offering reliable coverage against resistant bacterial strains."
//     },
//     {
//       SrNo: 23,
//       BrandName: "CEFRRAC CV 100 Dry Syp",
//       Packing: "Dry Syp",
//       Composition: "Cefpodoxime Proxetil 100 Mg + Clavulanic Acid 62.50Mg",
//       Category: "Pediatric Antibiotic",
//       Indications: ["Sinusitis", "Pneumonia", "Soft tissue infections"],
//       KeyBenefits: ["Higher strength for severe infections", "Well-tolerated in children", "Effective against Gram+ and Gram- bacteria"],
//       Description: "CEFRRAC CV 100 delivers potent pediatric antibiotic therapy for moderate to severe infections with enhanced beta-lactamase resistance."
//     },
//     {
//       SrNo: 24,
//       BrandName: "RRACJOINT TRIO Cap",
//       Packing: "1*10*10",
//       Composition: "Rosehip Extract, Boswellia Serrata Extract, Celery Leaves Extract, Devil's Claw Extract, Collagen Peptide Type 2, Glucosamine Sulphate, Hyaluronic Acid & Vitamin C",
//       Category: "Joint Health Supplement",
//       Indications: ["Osteoarthritis", "Joint stiffness", "Cartilage degeneration"],
//       KeyBenefits: ["Supports joint lubrication", "Reduces inflammation", "Promotes cartilage regeneration"],
//       Description: "RRACJOINT TRIO is a comprehensive joint care formula combining herbal extracts and structural nutrients to restore mobility and comfort."
//     },
//     {
//       SrNo: 25,
//       BrandName: "RRAC D3 MAX",
//       Packing: "1*15*10",
//       Composition: "Calcitriol .025mcg, Eicosapentaenoic Acid 180mg, Docosahexaenoic Acid 120mg, Methylcobalamin 1500mcg, Folic Acid 400mcg, Boron 1.5mg, Calcium Carbonate 500mg",
//       Category: "Bone & Nerve Health",
//       Indications: ["Osteoporosis", "Neuropathy", "Vitamin D deficiency"],
//       KeyBenefits: ["Comprehensive bone support", "Omega-3 for anti-inflammatory effect", "Neuroprotective nutrients"],
//       Description: "RRAC D3 MAX is a premium bone and nerve health supplement combining essential vitamins, minerals, and omega-3s for complete structural support."
//     }
//   ];

//   // Map categories to match your data structure
//   const categoryMapping = {
//     "NSAID + Analgesic": "pain",
//     "NSAID + Analgesic + Enzyme": "pain",
//     "Multi-symptom Relief": "cold",
//     "NSAID + Antipyretic": "pain",
//     "NSAID + Muscle Relaxant": "musculoskeletal",
//     "Injectable Muscle Relaxant": "musculoskeletal",
//     "Topical NSAID": "topical",
//     "Injectable NSAID": "pain",
//     "Gastrointestinal": "gi",
//     "Respiratory Syrup": "respiratory",
//     "Cold & Cough Syrup": "cold",
//     "Digestive Health": "gi",
//     "Immunity Booster": "wellness",
//     "Antioxidant & Wellness": "wellness",
//     "Neuroprotective Supplement": "neurology",
//     "Vitamin D Supplement": "bone",
//     "Nano Vitamin D": "bone",
//     "Antibiotic Combination": "antibiotics",
//     "Anti-allergic & Anti-asthmatic": "respiratory",
//     "Macrolide Antibiotic": "antibiotics",
//     "Pediatric Antibiotic": "antibiotics",
//     "Joint Health Supplement": "musculoskeletal",
//     "Bone & Nerve Health": "bone"
//   };

//   const products = productsData.map(product => ({
//     id: product.SrNo,
//     brandName: product.BrandName,
//     packaging: product.Packing,
//     composition: product.Composition,
//     category: categoryMapping[product.Category] || "wellness",
//     description: product.Description,
//     indications: product.Indications,
//     keyBenefits: product.KeyBenefits,
//     image: defaultImage
//   }));

//   const categories = [
//     { id: "all", name: "All Products", icon: "📦" },
//     { id: "pain", name: "Pain Management", icon: "😣" },
//     { id: "gi", name: "Gastrointestinal", icon: "🤢" },
//     { id: "respiratory", name: "Respiratory", icon: "🌬️" },
//     { id: "antibiotics", name: "Antibiotics", icon: "💊" },
//     { id: "wellness", name: "Wellness", icon: "🌿" },
//     { id: "musculoskeletal", name: "Musculoskeletal", icon: "💪" },
//     { id: "cold", name: "Cold & Cough", icon: "🤧" },
//     { id: "neurology", name: "Neurology", icon: "🧠" },
//     { id: "topical", name: "Topical", icon: "🧴" },
//     { id: "bone", name: "Bone Health", icon: "🦴" }
//   ];

//   const filteredProducts = products.filter(product => {
//     const matchesCategory = activeCategory === "all" || product.category === activeCategory;
//     const matchesSearch = product.brandName.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                          product.composition.toLowerCase().includes(searchTerm.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   const openProductDetail = (product) => {
//     setSelectedProduct(product);
//   };

//   const openInquiryModal = (productName = "") => {
//     setInquiryProduct(productName);
//     setShowInquiryModal(true);
//   };

//   const closeModals = () => {
//     setSelectedProduct(null);
//     setShowInquiryModal(false);
//     setInquiryProduct("");
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />
      
//       {/* Hero Section */}
//       <section className="relative py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white">
//         <div className="absolute inset-0 bg-black opacity-30"></div>
//         <div 
//           className="absolute inset-0 bg-cover bg-center"
//           style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8cGhhcm1hY2V1dGljYWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=1600&q=60)' }}
//         ></div>
//         <div className="container mx-auto px-4 relative z-10">
//           <div className="max-w-3xl mx-auto text-center">
//             <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Pharmaceutical Products</h1>
//             <p className="text-xl md:text-2xl font-light">
//               25+ High-quality pharmaceutical formulations across multiple therapeutic categories
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Products Introduction */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-blue-800 mb-6">Comprehensive Pharmaceutical Portfolio</h2>
//             <p className="text-lg text-gray-700 mb-6">
//               RRAC Healthcare offers 25+ high-quality pharmaceutical products formulated to address 
//               diverse healthcare needs. Our products are manufactured following WHO-GMP guidelines 
//               and undergo rigorous quality control processes.
//             </p>
//             <p className="text-lg text-gray-700">
//               From pain management to respiratory care, gastrointestinal treatments to nutritional 
//               supplements, our portfolio covers a wide spectrum of therapeutic areas.
//             </p>
//           </div>

//           {/* Stats Section */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-blue-800 mb-2">25+</div>
//               <div className="font-semibold text-gray-700">Products</div>
//             </div>
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-blue-800 mb-2">11</div>
//               <div className="font-semibold text-gray-700">Therapeutic Categories</div>
//             </div>
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-blue-800 mb-2">100%</div>
//               <div className="font-semibold text-gray-700">Quality Tested</div>
//             </div>
//             <div className="text-center p-6 bg-blue-50 rounded-xl">
//               <div className="text-3xl font-bold text-blue-800 mb-2">GMP</div>
//               <div className="font-semibold text-gray-700">Certified</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Search and Filter Section */}
//       <section className="py-8 bg-blue-50 sticky top-0 z-40 shadow-sm">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
//             <div className="w-full md:w-1/3">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search products by name or composition..."
//                   className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//               </div>
//             </div>
            
//             <div className="w-full md:w-2/3">
//               <div className="flex flex-wrap gap-2 justify-center">
//                 {categories.map(category => (
//                   <button
//                     key={category.id}
//                     onClick={() => setActiveCategory(category.id)}
//                     className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center ${
//                       activeCategory === category.id 
//                         ? 'bg-blue-700 text-white shadow-lg' 
//                         : 'bg-white text-blue-700 hover:bg-blue-100 border border-blue-200'
//                     }`}
//                   >
//                     <span className="mr-2">{category.icon}</span>
//                     {category.name}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Products Grid */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           {filteredProducts.length === 0 ? (
//             <div className="text-center py-12">
//               <p className="text-gray-700 text-lg">No products found matching your criteria.</p>
//               <button 
//                 onClick={() => {
//                   setActiveCategory("all");
//                   setSearchTerm("");
//                 }}
//                 className="mt-4 text-blue-700 hover:underline font-semibold"
//               >
//                 Clear filters
//               </button>
//             </div>
//           ) : (
//             <>
//               <div className="flex justify-between items-center mb-8">
//                 <h2 className="text-2xl font-bold text-blue-800">
//                   {activeCategory === "all" ? "All Products" : categories.find(c => c.id === activeCategory)?.name}
//                 </h2>
//                 <p className="text-gray-600 font-semibold">{filteredProducts.length} products found</p>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {filteredProducts.map((product) => (
//                   <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
//                     <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden flex items-center justify-center">
//                       <img 
//                         src={product.image} 
//                         alt={product.brandName}
//                         className="w-32 h-32 object-contain transition-transform duration-300 hover:scale-110"
//                       />
//                     </div>
//                     <div className="p-6">
//                       <div className="flex justify-between items-start mb-4">
//                         <h3 className="text-xl font-bold text-blue-800">{product.brandName}</h3>
//                         <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
//                           {product.packaging}
//                         </span>
//                       </div>
                      
//                       <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                      
//                       <div className="mb-6">
//                         <h4 className="text-sm font-semibold text-blue-800 mb-2">Composition:</h4>
//                         <p className="text-gray-700 text-sm line-clamp-2">{product.composition}</p>
//                       </div>
                      
//                       <div className="flex space-x-3">
//                         <button 
//                           onClick={() => openProductDetail(product)}
//                           className="flex-1 bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-blue-800 transition-colors shadow-md"
//                         >
//                           View Details
//                         </button>
//                         <button 
//                           onClick={() => openInquiryModal(product.brandName)}
//                           className="flex-1 border border-blue-700 text-blue-700 py-2 px-4 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors"
//                         >
//                           Inquiry
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </>
//           )}
//         </div>
//       </section>

//       {/* Product Detail Modal */}
//       {selectedProduct && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex justify-between items-center shadow-sm">
//               <h3 className="text-2xl font-bold text-blue-800">{selectedProduct.brandName}</h3>
//               <button onClick={closeModals} className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             </div>
            
//             <div className="p-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 flex items-center justify-center">
//                   <img 
//                     src={selectedProduct.image} 
//                     alt={selectedProduct.brandName}
//                     className="w-48 h-48 object-contain"
//                   />
//                 </div>
                
//                 <div className="space-y-6">
//                   <div>
//                     <h4 className="text-sm font-semibold text-blue-800 mb-2">Packaging:</h4>
//                     <p className="text-gray-700 font-medium">{selectedProduct.packaging}</p>
//                   </div>
                  
//                   <div>
//                     <h4 className="text-sm font-semibold text-blue-800 mb-2">Composition:</h4>
//                     <p className="text-gray-700">{selectedProduct.composition}</p>
//                   </div>
                  
//                   <div>
//                     <h4 className="text-sm font-semibold text-blue-800 mb-2">Description:</h4>
//                     <p className="text-gray-700">{selectedProduct.description}</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
//                 <div>
//                   <h4 className="text-sm font-semibold text-blue-800 mb-3">Indications:</h4>
//                   <ul className="text-gray-700 space-y-1">
//                     {selectedProduct.indications.map((indication, index) => (
//                       <li key={index} className="flex items-center">
//                         <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
//                         {indication}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
                
//                 <div>
//                   <h4 className="text-sm font-semibold text-blue-800 mb-3">Key Benefits:</h4>
//                   <ul className="text-gray-700 space-y-1">
//                     {selectedProduct.keyBenefits.map((benefit, index) => (
//                       <li key={index} className="flex items-center">
//                         <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
//                         {benefit}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
              
//               <div className="mt-8 flex justify-center">
//                 <button 
//                   onClick={() => openInquiryModal(selectedProduct.brandName)}
//                   className="bg-red-600 text-white py-3 px-8 rounded-lg hover:bg-red-700 transition-colors font-semibold shadow-lg"
//                 >
//                   Request Product Information
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Inquiry Modal */}
//      {showInquiryModal && (
//   <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//     <div className="bg-white rounded-xl max-w-md w-full h-[80vh] max-h-[700px] overflow-y-auto">
//       <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
//         <h3 className="text-xl font-bold text-blue-800">Product Inquiry</h3>
//         <p className="text-gray-600 mt-1">
//           Request information about {inquiryProduct || "our products"}
//         </p>
//       </div>

//       <div className="p-6">
//         <form className="space-y-4">
//           {/* Product Name */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
//             <input 
//               type="text"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//               value={inquiryProduct}
//               readOnly
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
//             <input 
//               type="email"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//               placeholder="Enter your email address"
//               required
//             />
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//             <input 
//               type="tel"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//               placeholder="Enter your phone number"
//             />
//           </div>

//           {/* Company */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
//             <input 
//               type="text"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//               placeholder="Enter your company name"
//             />
//           </div>

//           {/* Message */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
//             <textarea 
//               rows="4"
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//               placeholder="Tell us about your requirements"
//               required
//             ></textarea>
//           </div>

//           {/* Buttons */}
//           <div className="flex space-x-4 pt-4 sticky bottom-0 bg-white z-10 pb-4">
//             <button 
//               type="button"
//               onClick={closeModals}
//               className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
//             >
//               Cancel
//             </button>
//             <button 
//               type="submit"
//               className="flex-1 bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-800 transition-colors font-semibold"
//             >
//               Submit Inquiry
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   </div>
// )}


//       {/* Therapeutic Categories */}
//       <section className="py-16 bg-blue-50">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Therapeutic Categories</h2>
          
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
//             {categories.filter(c => c.id !== "all").map(category => (
//               <div 
//                 key={category.id}
//                 className="bg-white p-6 rounded-xl text-center cursor-pointer hover:shadow-md transition-shadow border border-blue-100 hover:border-blue-300"
//                 onClick={() => setActiveCategory(category.id)}
//               >
//                 <div className="text-3xl mb-3">{category.icon}</div>
//                 <h3 className="text-sm font-semibold text-blue-800">{category.name}</h3>
//                 <p className="text-xs text-gray-600 mt-1">
//                   {products.filter(p => p.category === category.id).length} products
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Quality Assurance */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-blue-800 mb-6">Quality Assurance</h2>
//             <p className="text-lg text-gray-700 mb-8">
//               All our products are manufactured in WHO-GMP certified facilities and undergo 
//               rigorous quality control processes to ensure safety, efficacy, and consistency.
//             </p>
            
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-blue-800">WHO-GMP Certified</h3>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-blue-800">Quality Testing</h3>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-blue-800">Regulatory Compliance</h3>
//               </div>
              
//               <div className="text-center">
//                 <div className="w-16 h-16 mx-auto bg-yellow-100 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                   </svg>
//                 </div>
//                 <h3 className="font-semibold text-blue-800">Fast Delivery</h3>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-blue-800 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold mb-6">Interested in Our Products?</h2>
//           <p className="text-xl mb-8 max-w-3xl mx-auto">
//             Contact our team for product information, pricing, or to place an order. We offer competitive 
//             pricing and reliable supply chain management.
//           </p>
          
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <button 
//               onClick={() => openInquiryModal("")}
//               className="bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
//             >
//               Request Product Catalog
//             </button>
//             <button 
//               onClick={() => openInquiryModal("General Inquiry")}
//               className="border border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors"
//             >
//               Contact Sales Team
//             </button>
//           </div>
//         </div>
//       </section>

//       <Footer />
      
//       <style jsx>{`
//         .line-clamp-2 {
//           display: -webkit-box;
//           -webkit-line-clamp: 2;
//           -webkit-box-orient: vertical;
//           overflow: hidden;
//         }
//       `}</style>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import rracLogo from "../assets/rrac-logo.png";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState("");
  const [formData, setFormData] = useState({
    productName: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultImage = rracLogo;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Real data implementation
  const productsData = [
    {
      SrNo: 1,
      BrandName: "RRACPAR Tab",
      Packing: "10*10",
      Composition: "Aceclofenac 100Mg + Paracetamol 325Mg",
      Category: "NSAID + Analgesic",
      Indications: ["Osteoarthritis", "Rheumatoid arthritis", "Musculoskeletal pain"],
      KeyBenefits: ["Dual pain relief", "Anti-inflammatory action", "Safe for long-term use"],
      Description: "RRACPAR Tab combines Aceclofenac and Paracetamol to provide effective relief from joint and muscle pain with minimal gastric irritation."
    },
    {
      SrNo: 2,
      BrandName: "RRACPAR SP Tab",
      Packing: "10*10",
      Composition: "Aceclofenac 100Mg + Paracetamol 325Mg + Serratiopeptidase 15Mg",
      Category: "NSAID + Analgesic + Enzyme",
      Indications: ["Soft tissue injury", "Post-operative swelling", "Arthritis"],
      KeyBenefits: ["Reduces inflammation", "Speeds up healing", "Minimizes edema"],
      Description: "Enhanced triple-action formula for pain, inflammation, and tissue repair—ideal for post-surgical and orthopedic recovery."
    },
    {
      SrNo: 3,
      BrandName: "RRACPAR ACTIVE Tab",
      Packing: "10*10",
      Composition: "Aceclofenac 100Mg + Paracetamol 325Mg + Cetirizine 10Mg + Caffeine 25Mg + Phenylephrine 5Mg",
      Category: "Multi-symptom Relief",
      Indications: ["Sinusitis", "Cold & flu", "Headache"],
      KeyBenefits: ["Decongests", "Relieves pain", "Reduces allergy symptoms"],
      Description: "A comprehensive solution for cold-related discomfort—targets pain, congestion, and allergic reactions in one tablet."
    },
    {
      SrNo: 4,
      BrandName: "RRACPAR SPASM Tab",
      Packing: "10*10",
      Composition: "Mefenamic Acid 500mg + Paracetamol 325mg",
      Category: "NSAID + Antipyretic",
      Indications: ["Menstrual cramps", "Fever", "Muscle pain"],
      KeyBenefits: ["Fast relief from spasms", "Reduces fever", "Safe for gynecological use"],
      Description: "RRACPAR SPASM is specially formulated to relieve painful spasms and fever, particularly effective in dysmenorrhea."
    },
    {
      SrNo: 5,
      BrandName: "RRACPAR TH Tab",
      Packing: "10*10",
      Composition: "Aceclofenac 100Mg + Thiocolchicoside 4Mg",
      Category: "NSAID + Muscle Relaxant",
      Indications: ["Back pain", "Sciatica", "Muscle stiffness"],
      KeyBenefits: ["Relaxes muscles", "Reduces inflammation", "Improves mobility"],
      Description: "Combines anti-inflammatory and muscle-relaxing properties to treat painful musculoskeletal conditions."
    },
    {
      SrNo: 6,
      BrandName: "RRACPAR TH Inj",
      Packing: "2ML*5",
      Composition: "Thiocolchicoside 4Mg",
      Category: "Injectable Muscle Relaxant",
      Indications: ["Acute muscle spasms", "Post-traumatic stiffness"],
      KeyBenefits: ["Fast onset", "Neuromuscular relief", "Convenient injectable format"],
      Description: "Quick-relief injectable for severe muscle spasms and post-injury stiffness."
    },
    {
      SrNo: 7,
      BrandName: "RRACPAR GEL Ointment",
      Packing: "30 Grm",
      Composition: "Diclofenac Gel",
      Category: "Topical NSAID",
      Indications: ["Joint pain", "Sprains", "Sports injuries"],
      KeyBenefits: ["Localized pain relief", "Non-greasy", "Quick absorption"],
      Description: "A fast-acting topical gel for targeted relief from inflammation and pain."
    },
    {
      SrNo: 8,
      BrandName: "RRACPAR AQ Inj",
      Packing: "1ML*10",
      Composition: "Diclofenac injection 75 Mg Aqua",
      Category: "Injectable NSAID",
      Indications: ["Severe pain", "Post-operative inflammation"],
      KeyBenefits: ["Rapid pain control", "Aqueous base", "Safe for IM use"],
      Description: "Water-based Diclofenac injection for quick and effective pain management."
    },
    {
      SrNo: 9,
      BrandName: "RABRRAC DSR",
      Packing: "10*10",
      Composition: "Rabeprazole Sodium 20Mg + Domperidone 30Mg",
      Category: "Gastrointestinal",
      Indications: ["GERD", "Acid reflux", "Heartburn"],
      KeyBenefits: ["Suppresses acid", "Improves gastric motility", "Relieves bloating"],
      Description: "Dual-action capsule for fast and sustained relief from acid reflux and indigestion."
    },
    {
      SrNo: 10,
      BrandName: "RRABRRAC LS",
      Packing: "10*10",
      Composition: "Rabeprazole Sodium 20Mg + Levosulpiride 75Mg",
      Category: "Gastrointestinal",
      Indications: ["Gastroparesis", "Functional dyspepsia"],
      KeyBenefits: ["Improves digestion", "Relieves bloating", "No food interaction"],
      Description: "Advanced GI support for patients with delayed gastric emptying and persistent dyspepsia."
    },
    {
      SrNo: 11,
      BrandName: "AMRRAC T Syp",
      Packing: "100 ML",
      Composition: "Ambroxol 15 Mg + Terbutaline 1.25 Mg + Guaiphenesin 50 Mg + Menthol 2.5 Mg",
      Category: "Respiratory Syrup",
      Indications: ["Wet cough", "Bronchitis", "COPD"],
      KeyBenefits: ["Loosens mucus", "Opens airways", "Soothes throat"],
      Description: "A powerful expectorant and bronchodilator combo for productive cough and chest congestion."
    },
    {
      SrNo: 12,
      BrandName: "RRACDYL Syp",
      Packing: "100 ML",
      Composition: "Dextromethorphan 15 MG + Chlorpheniramine 2 MG + Phenylephrine 5 MG",
      Category: "Cold & Cough Syrup",
      Indications: ["Dry cough", "Allergic rhinitis", "Nasal congestion"],
      KeyBenefits: ["Suppresses cough", "Relieves allergy", "Clears nasal passages"],
      Description: "Triple-action formula for dry cough, allergy, and cold symptoms."
    },
    {
      SrNo: 13,
      BrandName: "RRACZYME SYP",
      Packing: "200 ML",
      Composition: "Digestive Enzyme With B Complex",
      Category: "Digestive Health",
      Indications: ["Indigestion", "Flatulence", "Vitamin B deficiency"],
      KeyBenefits: ["Improves digestion", "Boosts metabolism", "Supports gut health"],
      Description: "A digestive tonic enriched with B vitamins for complete gastrointestinal support."
    },
    {
      SrNo: 14,
      BrandName: "VITASAVE Syp",
      Packing: "200 ML",
      Composition: "Multivitamin, Multi minerals & Antioxidant",
      Category: "Immunity Booster",
      Indications: ["Fatigue", "Low immunity", "Recovery phase"],
      KeyBenefits: ["Boosts immunity", "Improves energy", "Sugar-free"],
      Description: "Comprehensive multivitamin syrup for all age groups—supports immunity and recovery."
    },
    {
      SrNo: 15,
      BrandName: "CADMOX 9G Cap",
      Packing: "1*10*10",
      Composition: "Ginseng, Green Tea, Grape Seed, Ginkgo, Garlic, Guggul, Ginger, Lycopene, Omega-3, Amino Acids, Methylcobalamin, Vitamins, Minerals, L-Carnitine, Trace Elements",
      Category: "Antioxidant & Wellness",
      Indications: ["General fatigue", "Cardiovascular health", "Mental alertness"],
      KeyBenefits: ["Rich antioxidant profile", "Supports heart & brain", "Improves stamina"],
      Description: "A premium wellness capsule with 9 powerful herbal and nutritional ingredients for holistic health."
    },
    {
      SrNo: 16,
      BrandName: "METLAY OD Cap",
      Packing: "1*10*10",
      Composition: "Methylcobalamin 1500 mcg + Alpha Lipoic Acid 100mg + Pyridoxine 3Mg + Folic Acid 1.5Mg + Thiamine 10Mg",
      Category: "Neuroprotective Supplement",
      Indications: ["Diabetic neuropathy", "Peripheral nerve disorders", "Fatigue"],
      KeyBenefits: ["Improves nerve conduction", "Antioxidant protection", "Supports neurotransmitter synthesis"],
      Description: "METLAY OD is a potent neuro-supportive capsule designed to restore nerve function, reduce oxidative stress, and aid recovery in neuropathic conditions."
    },
    {
      SrNo: 17,
      BrandName: "RRAC D3 Softgel Cap",
      Packing: "8*10",
      Composition: "Cholecalciferol 60,000 IU",
      Category: "Vitamin D Supplement",
      Indications: ["Vitamin D deficiency", "Bone health", "Immune support"],
      KeyBenefits: ["Boosts calcium absorption", "Strengthens bones", "Improves immunity"],
      Description: "RRAC D3 Softgel delivers high-dose Vitamin D3 in a convenient softgel format to support bone density and immune resilience."
    },
    {
      SrNo: 18,
      BrandName: "RRAC D3 NANO",
      Packing: "5 ML*4",
      Composition: "Cholecalciferol 60,000 IU",
      Category: "Nano Vitamin D",
      Indications: ["Vitamin D deficiency", "Osteopenia", "General wellness"],
      KeyBenefits: ["Nano-form for better absorption", "Convenient liquid dose", "Supports bone metabolism"],
      Description: "RRAC D3 NANO offers nano-emulsified Vitamin D3 for superior bioavailability and faster correction of deficiency."
    },
    {
      SrNo: 19,
      BrandName: "CEFRRAC O Tab",
      Packing: "10*10",
      Composition: "Cefixime 200 Mg + Ofloxacin 200 Mg",
      Category: "Antibiotic Combination",
      Indications: ["UTI", "Respiratory infections", "Typhoid"],
      KeyBenefits: ["Broad-spectrum coverage", "Effective against Gram+ and Gram- bacteria", "Dual action antibiotic"],
      Description: "CEFRRAC O is a powerful antibiotic duo that targets resistant infections with enhanced efficacy and safety."
    },
    {
      SrNo: 20,
      BrandName: "LEVORRAC M Tab",
      Packing: "10*10",
      Composition: "Levocetirizine 5Mg + Montelukast 10Mg",
      Category: "Anti-allergic & Anti-asthmatic",
      Indications: ["Allergic rhinitis", "Asthma", "Seasonal allergies"],
      KeyBenefits: ["Relieves sneezing & congestion", "Prevents bronchospasm", "Non-sedating antihistamine"],
      Description: "LEVORRAC M provides dual relief from allergy and asthma symptoms, improving respiratory comfort and quality of life."
    },
    {
      SrNo: 21,
      BrandName: "AZITRON 500",
      Packing: "1*5*10",
      Composition: "Azithromycin 500 Mg",
      Category: "Macrolide Antibiotic",
      Indications: ["Throat infection", "Skin infection", "Pneumonia"],
      KeyBenefits: ["Once-daily dosing", "Broad-spectrum antibacterial", "Well-tolerated"],
      Description: "AZITRON 500 is a trusted macrolide antibiotic with convenient dosing and high efficacy against respiratory and skin infections."
    },
    {
      SrNo: 22,
      BrandName: "CEFRRAC CV 50 Dry Syp",
      Packing: "Dry Syp",
      Composition: "Cefpodoxime Proxetil 50 Mg + Clavulanic Acid 31.25Mg",
      Category: "Pediatric Antibiotic",
      Indications: ["Pharyngitis", "Otitis media", "Skin infections"],
      KeyBenefits: ["Safe for children", "Beta-lactamase protection", "Broad-spectrum efficacy"],
      Description: "CEFRRAC CV 50 is a pediatric-friendly antibiotic syrup offering reliable coverage against resistant bacterial strains."
    },
    {
      SrNo: 23,
      BrandName: "CEFRRAC CV 100 Dry Syp",
      Packing: "Dry Syp",
      Composition: "Cefpodoxime Proxetil 100 Mg + Clavulanic Acid 62.50Mg",
      Category: "Pediatric Antibiotic",
      Indications: ["Sinusitis", "Pneumonia", "Soft tissue infections"],
      KeyBenefits: ["Higher strength for severe infections", "Well-tolerated in children", "Effective against Gram+ and Gram- bacteria"],
      Description: "CEFRRAC CV 100 delivers potent pediatric antibiotic therapy for moderate to severe infections with enhanced beta-lactamase resistance."
    },
    {
      SrNo: 24,
      BrandName: "RRACJOINT TRIO Cap",
      Packing: "1*10*10",
      Composition: "Rosehip Extract, Boswellia Serrata Extract, Celery Leaves Extract, Devil's Claw Extract, Collagen Peptide Type 2, Glucosamine Sulphate, Hyaluronic Acid & Vitamin C",
      Category: "Joint Health Supplement",
      Indications: ["Osteoarthritis", "Joint stiffness", "Cartilage degeneration"],
      KeyBenefits: ["Supports joint lubrication", "Reduces inflammation", "Promotes cartilage regeneration"],
      Description: "RRACJOINT TRIO is a comprehensive joint care formula combining herbal extracts and structural nutrients to restore mobility and comfort."
    },
    {
      SrNo: 25,
      BrandName: "RRAC D3 MAX",
      Packing: "1*15*10",
      Composition: "Calcitriol .025mcg, Eicosapentaenoic Acid 180mg, Docosahexaenoic Acid 120mg, Methylcobalamin 1500mcg, Folic Acid 400mcg, Boron 1.5mg, Calcium Carbonate 500mg",
      Category: "Bone & Nerve Health",
      Indications: ["Osteoporosis", "Neuropathy", "Vitamin D deficiency"],
      KeyBenefits: ["Comprehensive bone support", "Omega-3 for anti-inflammatory effect", "Neuroprotective nutrients"],
      Description: "RRAC D3 MAX is a premium bone and nerve health supplement combining essential vitamins, minerals, and omega-3s for complete structural support."
    }
  ];

  const categoryMapping = {
    "NSAID + Analgesic": "pain",
    "NSAID + Analgesic + Enzyme": "pain",
    "Multi-symptom Relief": "cold",
    "NSAID + Antipyretic": "pain",
    "NSAID + Muscle Relaxant": "musculoskeletal",
    "Injectable Muscle Relaxant": "musculoskeletal",
    "Topical NSAID": "topical",
    "Injectable NSAID": "pain",
    "Gastrointestinal": "gi",
    "Respiratory Syrup": "respiratory",
    "Cold & Cough Syrup": "cold",
    "Digestive Health": "gi",
    "Immunity Booster": "wellness",
    "Antioxidant & Wellness": "wellness",
    "Neuroprotective Supplement": "neurology",
    "Vitamin D Supplement": "bone",
    "Nano Vitamin D": "bone",
    "Antibiotic Combination": "antibiotics",
    "Anti-allergic & Anti-asthmatic": "respiratory",
    "Macrolide Antibiotic": "antibiotics",
    "Pediatric Antibiotic": "antibiotics",
    "Joint Health Supplement": "musculoskeletal",
    "Bone & Nerve Health": "bone"
  };

  const products = productsData.map(product => ({
    id: product.SrNo,
    brandName: product.BrandName,
    packaging: product.Packing,
    composition: product.Composition,
    category: categoryMapping[product.Category] || "wellness",
    description: product.Description,
    indications: product.Indications,
    keyBenefits: product.KeyBenefits,
    image: defaultImage
  }));

  const categories = [
    { id: "all", name: "All Products", icon: "📦" },
    { id: "pain", name: "Pain Management", icon: "😣" },
    { id: "gi", name: "Gastrointestinal", icon: "🤢" },
    { id: "respiratory", name: "Respiratory", icon: "🌬️" },
    { id: "antibiotics", name: "Antibiotics", icon: "💊" },
    { id: "wellness", name: "Wellness", icon: "🌿" },
    { id: "musculoskeletal", name: "Musculoskeletal", icon: "💪" },
    { id: "cold", name: "Cold & Cough", icon: "🤧" },
    { id: "neurology", name: "Neurology", icon: "🧠" },
    { id: "topical", name: "Topical", icon: "🧴" },
    { id: "bone", name: "Bone Health", icon: "🦴" }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.brandName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         product.composition.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openProductDetail = (product) => {
    setSelectedProduct(product);
  };

  const openInquiryModal = (productName = "") => {
    setInquiryProduct(productName);
    setFormData(prev => ({
      ...prev,
      productName: productName
    }));
    setShowInquiryModal(true);
  };

  const closeModals = () => {
    setSelectedProduct(null);
    setShowInquiryModal(false);
    setInquiryProduct("");
    setFormData({
      productName: "",
      name: "",
      email: "",
      phone: "",
      company: "",
      message: ""
    });
    setIsSubmitting(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
  const response = await fetch("https://formspree.io/f/xpznjyrw", { 
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
  body: JSON.stringify(formData),
});


    const result = await response.json();

    if (response.ok) {
      toast.success("🎉 Inquiry sent successfully! We will contact you soon.", {
        position: "top-right",
        autoClose: 5000,
      });

      setFormData({
        productName: "",
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });

      setTimeout(() => {
        closeModals();
      }, 2000);
    } else {
      throw new Error(result.error || "Failed to send message");
    }
  } catch (error) {
    console.error("Error sending message:", error);
    toast.error("❌ Failed to send inquiry. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <ToastContainer />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8cGhhcm1hY2V1dGljYWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=1600&q=60)' }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Pharmaceutical Products</h1>
            <p className="text-xl md:text-2xl font-light">
              25+ High-quality pharmaceutical formulations across multiple therapeutic categories
            </p>
          </div>
        </div>
      </section>

      {/* Products Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">Comprehensive Pharmaceutical Portfolio</h2>
            <p className="text-lg text-gray-700 mb-6">
              RRAC Healthcare offers 25+ high-quality pharmaceutical products formulated to address 
              diverse healthcare needs. Our products are manufactured following WHO-GMP guidelines 
              and undergo rigorous quality control processes.
            </p>
            <p className="text-lg text-gray-700">
              From pain management to respiratory care, gastrointestinal treatments to nutritional 
              supplements, our portfolio covers a wide spectrum of therapeutic areas.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">25+</div>
              <div className="font-semibold text-gray-700">Products</div>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">11</div>
              <div className="font-semibold text-gray-700">Therapeutic Categories</div>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">100%</div>
              <div className="font-semibold text-gray-700">Quality Tested</div>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-800 mb-2">GMP</div>
              <div className="font-semibold text-gray-700">Certified</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-blue-50 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="w-full md:w-1/3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products by name or composition..."
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="w-full md:w-2/3">
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center ${
                      activeCategory === category.id 
                        ? 'bg-blue-700 text-white shadow-lg' 
                        : 'bg-white text-blue-700 hover:bg-blue-100 border border-blue-200'
                    }`}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-700 text-lg">No products found matching your criteria.</p>
              <button 
                onClick={() => {
                  setActiveCategory("all");
                  setSearchTerm("");
                }}
                className="mt-4 text-blue-700 hover:underline font-semibold"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-blue-800">
                  {activeCategory === "all" ? "All Products" : categories.find(c => c.id === activeCategory)?.name}
                </h2>
                <p className="text-gray-600 font-semibold">{filteredProducts.length} products found</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
                    <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden flex items-center justify-center">
                      <img 
                        src={product.image} 
                        alt={product.brandName}
                        className="w-32 h-32 object-contain transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-blue-800">{product.brandName}</h3>
                        <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
                          {product.packaging}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                      
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-blue-800 mb-2">Composition:</h4>
                        <p className="text-gray-700 text-sm line-clamp-2">{product.composition}</p>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => openProductDetail(product)}
                          className="flex-1 bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-blue-800 transition-colors shadow-md"
                        >
                          View Details
                        </button>
                        <button 
                          onClick={() => openInquiryModal(product.brandName)}
                          className="flex-1 border border-blue-700 text-blue-700 py-2 px-4 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors"
                        >
                          Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex justify-between items-center shadow-sm">
              <h3 className="text-2xl font-bold text-blue-800">{selectedProduct.brandName}</h3>
              <button onClick={closeModals} className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 flex items-center justify-center">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.brandName}
                    className="w-48 h-48 object-contain"
                  />
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-blue-800 mb-2">Packaging:</h4>
                    <p className="text-gray-700 font-medium">{selectedProduct.packaging}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-blue-800 mb-2">Composition:</h4>
                    <p className="text-gray-700">{selectedProduct.composition}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-blue-800 mb-2">Description:</h4>
                    <p className="text-gray-700">{selectedProduct.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div>
                  <h4 className="text-sm font-semibold text-blue-800 mb-3">Indications:</h4>
                  <ul className="text-gray-700 space-y-1">
                    {selectedProduct.indications.map((indication, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                        {indication}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-blue-800 mb-3">Key Benefits:</h4>
                  <ul className="text-gray-700 space-y-1">
                    {selectedProduct.keyBenefits.map((benefit, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 flex justify-center">
                <button 
                  onClick={() => openInquiryModal(selectedProduct.brandName)}
                  className="bg-red-600 text-white py-3 px-8 rounded-lg hover:bg-red-700 transition-colors font-semibold shadow-lg"
                >
                  Request Product Information
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-blue-800">Product Inquiry</h3>
              <p className="text-gray-600 mt-1">
                Request information about {inquiryProduct || "our products"}
              </p>
            </div>
            
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input 
                    type="text" 
                    name="productName"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-gray-50"
                    value={formData.productName}
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input 
                    type="text" 
                    name="company"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Enter your company name"
                    value={formData.company}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea 
                    rows="4" 
                    name="message"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Tell us about your requirements"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
                
                <div className="flex space-x-4 pt-4">
                  <button 
                    type="button"
                    onClick={closeModals}
                    disabled={isSubmitting}
                    className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors font-semibold disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-800 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      "Submit Inquiry"
                    )}
                  </button>
                </div>
              </form>
              
              <p className="text-xs text-gray-500 mt-4 text-center">
                We'll respond to your inquiry within 24 hours.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Therapeutic Categories */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">Therapeutic Categories</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.filter(c => c.id !== "all").map(category => (
              <div 
                key={category.id}
                className="bg-white p-6 rounded-xl text-center cursor-pointer hover:shadow-md transition-shadow border border-blue-100 hover:border-blue-300"
                onClick={() => setActiveCategory(category.id)}
              >
                <div className="text-3xl mb-3">{category.icon}</div>
                <h3 className="text-sm font-semibold text-blue-800">{category.name}</h3>
                <p className="text-xs text-gray-600 mt-1">
                  {products.filter(p => p.category === category.id).length} products
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">Quality Assurance</h2>
            <p className="text-lg text-gray-700 mb-8">
              All our products are manufactured in WHO-GMP certified facilities and undergo 
              rigorous quality control processes to ensure safety, efficacy, and consistency.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-blue-800">WHO-GMP Certified</h3>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-blue-800">Quality Testing</h3>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-blue-800">Regulatory Compliance</h3>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-blue-800">Fast Delivery</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Interested in Our Products?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Contact our team for product information, pricing, or to place an order. We offer competitive 
            pricing and reliable supply chain management.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => openInquiryModal("")}
              className="bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              Request Product Catalog
            </button>
            <button 
              onClick={() => openInquiryModal("General Inquiry")}
              className="border border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors"
            >
              Contact Sales Team
            </button>
          </div>
        </div>
      </section>

      <Footer />
      
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}