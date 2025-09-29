

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// const Products = () => {
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [expandedProduct, setExpandedProduct] = useState(null);

  
//   useEffect(() => {
//     // Smooth scroll to top when page loads
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, []);

//   const categories = [
//     {
//       id: 'respiratory',
//       name: 'Respiratory Care',
//       description: 'Products for respiratory health, cough, cold, and asthma management',
//       icon: '🌬️',
//       products: [
//         {
//           name: 'Amrrac-T Syrup',
//           description: 'Ambroxol + Terbutaline + Guaiphenesin + Menthol',
//           benefits: ['Relieves wet cough', 'Reduces mucus viscosity', 'Dilates airways'],
//           image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=200&q=60'
//         },
//         {
//           name: 'Broncho-FX',
//           description: 'For bronchial asthma and COPD management',
//           benefits: ['Long-acting relief', 'Reduces inflammation', 'Improves breathing'],
//           image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=200&q=60'
//         }
//       ]
//     },
//     {
//       id: 'pain',
//       name: 'Pain Management',
//       description: 'Analgesics and anti-inflammatory medications',
//       icon: '⚕️',
//       products: [
//         {
//           name: 'Rracpar-SP Tablets',
//           description: 'Aceclofenac + Paracetamol + Serratiopeptidase',
//           benefits: ['Pain relief', 'Reduces inflammation', 'Anti-edemic action'],
//           image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=200&q=60'
//         }
//       ]
//     },
//     {
//       id: 'immunity',
//       name: 'Immunity Boosters',
//       description: 'Vitamins, supplements, and immunity enhancing products',
//       icon: '🛡️',
//       products: [
//         {
//           name: 'Vitasave Syrup',
//           description: 'Multivitamin + Multimineral + Antioxidants',
//           benefits: ['Boosts immunity', 'Improves energy', 'Antioxidant protection'],
//           image: 'https://images.unsplash.com/photo-1632889719793-79b65d3f4e02?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dml0YW1pbnN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=200&q=60'
//         }
//       ]
//     }
//   ];

//   const filteredCategories = activeCategory === "all" 
//     ? categories 
//     : categories.filter(category => category.id === activeCategory);

//   return (
//     <div className="py-16 bg-gradient-to-b from-blue-50 to-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Section Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-extrabold text-blue-900 mb-4 relative inline-block">
//             Featured Pharmaceutical Products
//             <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>
//           </h2>
//           <p className="text-xl text-blue-800 max-w-3xl mx-auto">
//             Discover our carefully selected range of pharmaceutical solutions designed to improve patient outcomes.
//           </p>
//         </div>

//         {/* Category Filters */}
//         <div className="flex flex-wrap justify-center gap-3 mb-10">
//           <button
//             onClick={() => setActiveCategory("all")}
//             className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
//               activeCategory === "all"
//                 ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
//                 : "bg-white text-blue-900 border border-blue-200 hover:border-orange-300 hover:shadow-md"
//             }`}
//           >
//             All Products
//           </button>
//           {categories.map((category) => (
//             <button
//               key={category.id}
//               onClick={() => setActiveCategory(category.id)}
//               className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
//                 activeCategory === category.id
//                   ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
//                   : "bg-white text-blue-900 border border-blue-200 hover:border-orange-300 hover:shadow-md"
//               }`}
//             >
//               {category.name}
//             </button>
//           ))}
//         </div>

//         {/* Products Grid - Limited Items */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
//           {filteredCategories.map((category) => (
//             <div key={category.id} className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl border border-blue-100">
//               {/* Category Header */}
//               <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-5 text-white">
//                 <div className="flex items-center mb-2">
//                   <span className="text-2xl mr-3">{category.icon}</span>
//                   <h3 className="text-xl font-bold">{category.name}</h3>
//                 </div>
//                 <p className="text-blue-100 text-sm">{category.description}</p>
//               </div>
              
//               {/* Products List - Limited to 2 items */}
//               <div className="p-5">
//                 <h4 className="text-md font-semibold text-blue-900 mb-3">Featured Products:</h4>
//                 <div className="space-y-4">
//                   {category.products.slice(0, 2).map((product, index) => (
//                     <div 
//                       key={index} 
//                       className="border border-blue-100 rounded-lg p-4 hover:bg-orange-50 transition-colors duration-200 cursor-pointer"
//                       onClick={() => setExpandedProduct(product)}
//                     >
//                       <div className="flex items-start">
//                         <div className="w-14 h-14 bg-gradient-to-r from-red-100 to-orange-100 rounded-lg flex items-center justify-center mr-4">
//                           <span className="text-xl">💊</span>
//                         </div>
//                         <div>
//                           <h5 className="font-semibold text-blue-900">{product.name}</h5>
//                           <p className="text-xs text-blue-700 mt-1">{product.description}</p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
                
//                <Link
//   to={`/products?category=${category.id}`}
//   className="mt-5 block w-full py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-sm rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 text-center"
// >
//   View All {category.name} Products
// </Link>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Distributor Services Section */}
//         <div className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl p-8 shadow-lg text-white">
//           <div className="text-center mb-6">
//             <h3 className="text-2xl font-bold mb-2">Distribution Services</h3>
//             <p className="text-blue-100">We provide reliable distribution services for pharmacies and healthcare providers</p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//             <div className="bg-blue-700/30 p-5 rounded-2xl backdrop-blur-sm border border-blue-500/20">
//               <div className="text-3xl mb-3">🚚</div>
//               <h4 className="font-semibold mb-2">Nationwide Shipping</h4>
//               <p className="text-sm text-blue-100">Fast and reliable delivery across the country</p>
//             </div>
            
//             <div className="bg-blue-700/30 p-5 rounded-2xl backdrop-blur-sm border border-blue-500/20">
//               <div className="text-3xl mb-3">📦</div>
//               <h4 className="font-semibold mb-2">Bulk Orders</h4>
//               <p className="text-sm text-blue-100">Special pricing for large quantity orders</p>
//             </div>
            
//             <div className="bg-blue-700/30 p-5 rounded-2xl backdrop-blur-sm border border-blue-500/20">
//               <div className="text-3xl mb-3">🔒</div>
//               <h4 className="font-semibold mb-2">Quality Assurance</h4>
//               <p className="text-sm text-blue-100">Maintaining product integrity throughout the supply chain</p>
//             </div>
//           </div>
          
//           <div className="text-center">
//            <Link
//   to="/contact"
//   className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-md inline-block text-center"
// >
//   Contact Our Distribution Team
// </Link>
//           </div>
//         </div>

//         {/* Product Detail Modal */}
//         {expandedProduct && (
//           <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
//             <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
//               <div className="p-6">
//                 <div className="flex justify-between items-start mb-6">
//                   <h3 className="text-2xl font-bold text-blue-900">{expandedProduct.name}</h3>
//                   <button 
//                     onClick={() => setExpandedProduct(null)}
//                     className="text-blue-700 hover:text-blue-900"
//                   >
//                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                   </button>
//                 </div>
                
//                 <div className="flex flex-col md:flex-row gap-6 mb-6">
//                   <div className="md:w-1/3">
//                     <div className="w-full h-48 bg-gradient-to-r from-red-100 to-orange-100 rounded-lg flex items-center justify-center">
//                       <span className="text-5xl">💊</span>
//                     </div>
//                   </div>
//                   <div className="md:w-2/3">
//                     <p className="text-blue-800 mb-4">{expandedProduct.description}</p>
                    
//                     <h4 className="font-semibold text-blue-900 mb-2">Key Benefits:</h4>
//                     <ul className="space-y-2 mb-6">
//                       {expandedProduct.benefits.map((benefit, index) => (
//                         <li key={index} className="flex items-start">
//                           <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                           </svg>
//                           <span className="text-blue-800">{benefit}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
                
//                 <div className="grid grid-cols-2 gap-4">
//                   <button className="py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300">
//                     Request Sample
//                   </button>
//                   <button className="py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300">
//                     Download Brochure
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Products;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import jsPDF from "jspdf";

// Import your actual images
import CeffracCV from '../assets/IMG-20250914-WA0001.jpg';
import RracparTablets from '../assets/IMG-20250914-WA0002.jpg';
import RracparSP from '../assets/IMG-20250914-WA0003.jpg';
import RabbracDSR from '../assets/IMG-20250914-WA0004.jpg';
import RabracLS from '../assets/IMG-20250914-WA0005.jpg';
import MetlayOD from '../assets/IMG-20250914-WA0006.jpg';
import AmracTSyrup from '../assets/IMG-20250914-WA0007.jpg';
import VitasaveSyrup from '../assets/IMG-20250914-WA0008.jpg';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [expandedProduct, setExpandedProduct] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Your actual product data organized by categories with correct image imports
  const categories = [
    {
      id: 'antibiotics',
      name: 'Antibiotics',
      description: 'Broad-spectrum antibiotics for various infections',
      icon: '🦠',
      products: [
        {
          name: 'Ceffrac-CV 50/100 DRY SYRUP',
          description: 'Cefpodoxime Proxetil + Clavulanic Acid - Pediatric dry syrup',
          composition: {
            "Cefpodoxime Proxetil": "50/100mg per 5ml",
            "Clavulanic Acid": "31.25/62.5mg per 5ml"
          },
          target: "Pediatric use",
          indications: [
            "Pharyngitis", "Tonsillitis", "Acute otitis media", "Sinusitis",
            "Community acquired pneumonia", "Skin & Soft Tissue Infection"
          ],
          benefits: [
            "Highly active against Gram+ and Gram- bacteria",
            "Effective, safe, well-tolerated for acute otitis media in children"
          ],
          slogan: "Provide coverage, beyond compare",
          image: CeffracCV
        }
      ]
    },
    {
      id: 'pain',
      name: 'Pain Management',
      description: 'Analgesics and anti-inflammatory medications',
      icon: '⚕️',
      products: [
        {
          name: 'Rracpar Tablets',
          description: 'Aceclofenac 100mg + Paracetamol 325mg',
          composition: {
            "Aceclofenac": "100mg",
            "Paracetamol": "325mg"
          },
          indications: [
            "Osteoarthritis", "Rheumatoid arthritis", "Ankylosing spondylitis",
            "Low back pain", "Dental pain", "Gynaecological pain"
          ],
          benefits: [
            "Eases pain and reduces inflammation",
            "Rapid relief that lasts long"
          ],
          tagline: "Eases Pain and Reduces Inflammation",
          image: RracparTablets
        },
        {
          name: 'Rracpar-SP',
          description: 'Aceclofenac + Paracetamol + Serratiopeptidase',
          composition: {
            "Aceclofenac": "100 mg",
            "Paracetamol": "325 mg",
            "Serratiopeptidase": "15 mg"
          },
          benefits: {
            "Aceclofenac": "A trusted & tested NSAID",
            "Paracetamol": "A time tested analgesic & anti-pyretic",
            "Serratiopeptidase": [
              "Anti-inflammatory, anti-oedemic & fibrinolytic activity",
              "Speeds up tissue repair & healing"
            ]
          },
          indications: [
            "Soft tissue injury", "Dysmenorrhoea", "Cesarean section", "Fracture",
            "Osteoarthritis (OA)", "Rheumatoid arthritis (RA)", "Gout"
          ],
          tagline: "Smart Way to Tackle Pain & Inflammation",
          image: RracparSP
        }
      ]
    },
    {
      id: 'gastro',
      name: 'Gastrointestinal',
      description: 'Medications for digestive health and GERD',
      icon: '👨‍⚕️',
      products: [
        {
          name: 'Rabbrac-DSR',
          description: 'Rabeprazole + Domperidone SR',
          composition: {
            "Rabeprazole (Enteric Coated)": "20mg",
            "Domperidone SR": "30mg"
          },
          indications: ["GERD", "Dyspepsia", "Heartburn", "Bloating", "Regurgitation"],
          benefits: [
            "Immediate relief from heartburn and non-erosive GERD",
            "Reduces severity of nocturnal dyspeptic symptoms"
          ],
          slogan: "Fast Relief, Sustained Relief",
          image: RabbracDSR
        },
        {
          name: 'Rabrrac-LS CAPSULES',
          description: 'Rabeprazole + Levosulpiride SR',
          composition: {
            "Rabeprazole (Enteric Coated)": "20 mg",
            "Levosulpiride (Sustained Release)": "75 mg"
          },
          benefits: [
            "Rapid, profound, and consistent acid inhibition",
            "Persistent counteraction against H. Pylori",
            "No clinically significant drug/food interaction"
          ],
          indications: ["GERD", "Diabetes Gastroparesis", "Gastric Ulcer", "Duodenal Ulcer"],
          tagline: "Calm the brain, cool the belly",
          image: RabracLS
        }
      ]
    },
    {
      id: 'neuro',
      name: 'Neurological',
      description: 'Medications for nerve disorders and neurological conditions',
      icon: '🧠',
      products: [
        {
          name: 'Metlay-OD Capsules',
          description: 'Methylcobalamin + Alpha Lipoic Acid + B Vitamins',
          composition: {
            "Methylcobalamin": "1500 mcg",
            "Alpha Lipoic Acid": "100 mg",
            "Pyridoxine": "3 mg",
            "Folic Acid": "1.5 mg",
            "Thiamine": "100 mg"
          },
          purpose: "Faster recovery in nerve disorders",
          indications: [
            "Diabetic Neuropathy", "Peripheral Neuropathy", "Drug-induced Neuropathy",
            "Alcoholic Neuropathy", "Muscle weakness", "Homocysteinemia"
          ],
          tagline: "For Faster Recovery in Nerve Disorders",
          image: MetlayOD
        }
      ]
    },
    {
      id: 'respiratory',
      name: 'Respiratory Care',
      description: 'Products for respiratory health and breathing conditions',
      icon: '🌬️',
      products: [
        {
          name: 'Amrac-T Syrup',
          description: 'Ambroxol + Terbutaline + Guaiphenesin + Menthol',
          composition: {
            "Ambroxol Hydrochloride": "15 mg",
            "Terbutaline Sulphate": "1.25 mg",
            "Guaiphenesin": "50 mg",
            "Menthol": "2.5 mg"
          },
          tagline: "Easy Breathing Every Time...",
          benefits: [
            "Right choice against wet cough",
            "Relieves cough and congestion",
            "Supports respiratory health"
          ],
          indications: [
            "Bronchial asthma", "Pulmonary emphysema", "COPD / URTI", "Smoking cough"
          ],
          image: AmracTSyrup
        }
      ]
    },
    {
      id: 'immunity',
      name: 'Immunity & Wellness',
      description: 'Vitamins, supplements and overall wellness products',
      icon: '🛡️',
      products: [
        {
          name: 'Vitasave Syrup',
          description: 'Multivitamin + Multimineral + Antioxidants - Sugar Free',
          composition: {
            "Vitamin A": "2500 IU",
            "Vitamin E": "5 IU",
            "Cholecalciferol (Vitamin D3)": "200 IU",
            "Thiamine Hydrochloride": "1 mg",
            "Riboflavin Sodium Phosphate": "1 mg",
            "Pyridoxine Hydrochloride": "1 mg",
            "Niacinamide": "15 mg",
            "Cyanocobalamin": "1 mcg",
            "Iron": "4 mg",
            "Zinc": "5 mg",
            "Copper": "0.5 mg",
            "Selenium": "50 mcg",
            "Manganese": "0.5 mg",
            "Molybdenum": "50 mcg",
            "Iodine": "50 mcg"
          },
          purpose: "Boosts body immunity and supports overall wellness",
          benefits: {
            "Multivitamin": ["Counters free radicals", "Maintains healthy nerves", "Improves concentration"],
            "Multimineral": ["Boosts immune system", "Promotes bone mineral density"],
            "Antioxidants": ["Acts as free-radical scavenger", "Improves overall health"]
          },
          tagline: "MUST FOR A HEALTHY LIFE",
          image: VitasaveSyrup
        }
      ]
    }
  ];

  const filteredCategories = activeCategory === "all" 
    ? categories 
    : categories.filter(category => category.id === activeCategory);

  // Function to handle PDF brochure generation and download
  const handleDownloadBrochure = async (product) => {
    // Create new PDF document
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    let yPosition = 20;

    // Add header with company logo and name
    pdf.setFillColor(23, 37, 84); // Blue color
    pdf.rect(0, 0, pageWidth, 60, 'F');
    
    pdf.setFontSize(24);
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.text('RRAC HEALTHCARE', pageWidth / 2, 25, { align: 'center' });
    
    pdf.setFontSize(12);
    pdf.setTextColor(200, 200, 255);
    pdf.text('Quality Pharmaceutical Products', pageWidth / 2, 35, { align: 'center' });
    
    pdf.setFontSize(10);
    pdf.text('For Healthcare Professionals Only', pageWidth / 2, 45, { align: 'center' });

    yPosition = 70;

    // Add product title
    pdf.setFontSize(18);
    pdf.setTextColor(23, 37, 84); // Dark blue
    pdf.setFont('helvetica', 'bold');
    pdf.text(product.name.toUpperCase(), pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 15;

    // Add product description
    pdf.setFontSize(12);
    pdf.setTextColor(0, 0, 0);
    pdf.setFont('helvetica', 'normal');
    const descriptionLines = pdf.splitTextToSize(product.description, pageWidth - 40);
    pdf.text(descriptionLines, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += descriptionLines.length * 7 + 10;

    // Add tagline/slogan if available
    if (product.tagline || product.slogan) {
      pdf.setFontSize(11);
      pdf.setTextColor(220, 38, 38); // Red color
      pdf.setFont('helvetica', 'italic');
      const tagline = product.tagline || product.slogan;
      pdf.text(`"${tagline}"`, pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 10;
    }

    // Add composition section
    pdf.setFontSize(14);
    pdf.setTextColor(23, 37, 84);
    pdf.setFont('helvetica', 'bold');
    pdf.text('COMPOSITION', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    pdf.setFont('helvetica', 'normal');
    
    Object.entries(product.composition || {}).forEach(([key, value]) => {
      if (yPosition > pageHeight - 50) {
        pdf.addPage();
        yPosition = 20;
      }
      pdf.text(`• ${key}: ${value}`, 25, yPosition);
      yPosition += 7;
    });
    yPosition += 5;

    // Add indications section
    if (product.indications && product.indications.length > 0) {
      if (yPosition > pageHeight - 80) {
        pdf.addPage();
        yPosition = 20;
      }
      
      pdf.setFontSize(14);
      pdf.setTextColor(23, 37, 84);
      pdf.setFont('helvetica', 'bold');
      pdf.text('INDICATIONS', 20, yPosition);
      yPosition += 10;

      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'normal');
      
      product.indications.forEach(indication => {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.text(`• ${indication}`, 25, yPosition);
        yPosition += 6;
      });
      yPosition += 5;
    }

    // Add benefits section
    if (yPosition > pageHeight - 80) {
      pdf.addPage();
      yPosition = 20;
    }
    
    pdf.setFontSize(14);
    pdf.setTextColor(23, 37, 84);
    pdf.setFont('helvetica', 'bold');
    pdf.text('KEY BENEFITS', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(10);
    pdf.setTextColor(0, 0, 0);
    pdf.setFont('helvetica', 'normal');

    if (Array.isArray(product.benefits)) {
      product.benefits.forEach(benefit => {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.text(`• ${benefit}`, 25, yPosition);
        yPosition += 6;
      });
    } else if (typeof product.benefits === 'object') {
      Object.entries(product.benefits || {}).forEach(([key, value]) => {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 20;
        }
        const benefitsText = Array.isArray(value) ? value.join(', ') : value;
        pdf.text(`• ${key}: ${benefitsText}`, 25, yPosition);
        yPosition += 6;
      });
    }
    yPosition += 10;

    // Add footer with contact information
    if (yPosition > pageHeight - 50) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setDrawColor(200, 200, 200);
    pdf.line(20, yPosition, pageWidth - 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text('For more information, please contact:', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 6;
    pdf.text('RRAC Healthcare - Phone: +91 70048 30042 - Email: info@rrachealthcare.com - Website: https://rrachealthcare.com', 
             pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 6;
    pdf.text('This information is intended for healthcare professionals only.', 
             pageWidth / 2, yPosition, { align: 'center' });

    // Add page numbers
    const pageCount = pdf.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text(`Page ${i} of ${pageCount}`, pageWidth - 20, pageHeight - 10, { align: 'right' });
    }

    // Download the PDF
    pdf.save(`${product.name.replace(/\s+/g, '_')}_Brochure.pdf`);
  };

  return (
    <div className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-blue-900 mb-4 relative inline-block">
            Our Pharmaceutical Products
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>
          </h2>
          <p className="text-xl text-blue-800 max-w-3xl mx-auto">
            Discover our comprehensive range of pharmaceutical solutions designed to improve patient outcomes across various therapeutic areas.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
                : "bg-white text-blue-900 border border-blue-200 hover:border-orange-300 hover:shadow-md"
            }`}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg"
                  : "bg-white text-blue-900 border border-blue-200 hover:border-orange-300 hover:shadow-md"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredCategories.map((category) => (
            <div key={category.id} className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl border border-blue-100">
              {/* Category Header */}
              <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-5 text-white">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">{category.icon}</span>
                  <h3 className="text-xl font-bold">{category.name}</h3>
                </div>
                <p className="text-blue-100 text-sm">{category.description}</p>
              </div>
              
              {/* Products List */}
              <div className="p-5">
                <h4 className="text-md font-semibold text-blue-900 mb-3">Featured Products:</h4>
                <div className="space-y-4">
                  {category.products.slice(0, 2).map((product, index) => (
                    <div 
                      key={index} 
                      className="border border-blue-100 rounded-lg p-4 hover:bg-orange-50 transition-colors duration-200 cursor-pointer"
                      onClick={() => setExpandedProduct(product)}
                    >
                      <div className="flex items-start">
                        <div className="w-14 h-14 bg-gradient-to-r from-red-100 to-orange-100 rounded-lg flex items-center justify-center mr-4 overflow-hidden">
                          {product.image ? (
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-xl">💊</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <h5 className="font-semibold text-blue-900">{product.name}</h5>
                          <p className="text-xs text-blue-700 mt-1">{product.description}</p>
                          {product.tagline && (
                            <p className="text-xs text-orange-600 font-medium mt-1">{product.tagline}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Link
                  to={`/products?category=${category.id}`}
                  className="mt-5 block w-full py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-sm rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 text-center"
                >
                  View All {category.name} Products
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Distributor Services Section */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl p-8 shadow-lg text-white">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Distribution Services</h3>
            <p className="text-blue-100">We provide reliable distribution services for pharmacies and healthcare providers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-700/30 p-5 rounded-2xl backdrop-blur-sm border border-blue-500/20">
              <div className="text-3xl mb-3">🚚</div>
              <h4 className="font-semibold mb-2">Nationwide Shipping</h4>
              <p className="text-sm text-blue-100">Fast and reliable delivery across the country</p>
            </div>
            
            <div className="bg-blue-700/30 p-5 rounded-2xl backdrop-blur-sm border border-blue-500/20">
              <div className="text-3xl mb-3">📦</div>
              <h4 className="font-semibold mb-2">Bulk Orders</h4>
              <p className="text-sm text-blue-100">Special pricing for large quantity orders</p>
            </div>
            
            <div className="bg-blue-700/30 p-5 rounded-2xl backdrop-blur-sm border border-blue-500/20">
              <div className="text-3xl mb-3">🔒</div>
              <h4 className="font-semibold mb-2">Quality Assurance</h4>
              <p className="text-sm text-blue-100">Maintaining product integrity throughout the supply chain</p>
            </div>
          </div>
          
          <div className="text-center">
            <Link
              to="/contact"
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-md inline-block text-center"
            >
              Contact Our Distribution Team
            </Link>
          </div>
        </div>

        {/* Product Detail Modal */}
        {expandedProduct && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-blue-900">{expandedProduct.name}</h3>
                  <button 
                    onClick={() => setExpandedProduct(null)}
                    className="text-blue-700 hover:text-blue-900"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="flex flex-col md:flex-row gap-6 mb-6">
                  <div className="md:w-1/3">
                    <div className="w-full h-48 bg-gradient-to-r from-red-100 to-orange-100 rounded-lg flex items-center justify-center overflow-hidden">
                      {expandedProduct.image ? (
                        <img 
                          src={expandedProduct.image} 
                          alt={expandedProduct.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-5xl">💊</span>
                      )}
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-blue-800 mb-4">{expandedProduct.description}</p>
                    
                    {expandedProduct.composition && (
                      <>
                        <h4 className="font-semibold text-blue-900 mb-2">Composition:</h4>
                        <ul className="space-y-1 mb-4 text-sm">
                          {Object.entries(expandedProduct.composition).map(([key, value]) => (
                            <li key={key} className="flex justify-between">
                              <span className="text-blue-700 font-medium">{key}:</span>
                              <span className="text-blue-800">{value}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    
                    <h4 className="font-semibold text-blue-900 mb-2">Key Benefits:</h4>
                    <ul className="space-y-2 mb-4">
                      {Array.isArray(expandedProduct.benefits) ? (
                        expandedProduct.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-blue-800">{benefit}</span>
                          </li>
                        ))
                      ) : (
                        Object.entries(expandedProduct.benefits || {}).map(([key, value]) => (
                          <li key={key} className="flex items-start">
                            <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-blue-800 font-medium">{key}: </span>
                            <span className="text-blue-800 ml-1">{Array.isArray(value) ? value.join(', ') : value}</span>
                          </li>
                        ))
                      )}
                    </ul>

                    {expandedProduct.indications && (
                      <>
                        <h4 className="font-semibold text-blue-900 mb-2">Indications:</h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {expandedProduct.indications.map((indication, index) => (
                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                              {indication}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {/* <button className="py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300">
                    Request Sample
                  </button> */}
                  <a
                href="https://wa.me/918010449499"
                className="bg-green-600 text-white px-4 py-2 text-nowrap rounded-md  hidden sm:flex"
              >
               Request Sample
              </a>
                  <button 
                    onClick={() => handleDownloadBrochure(expandedProduct)}
                    className="py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300"
                  >
                    Download PDF Brochure
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;