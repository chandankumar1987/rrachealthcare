// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import React, { useState, useEffect } from "react";
// export default function ResearchPage() {

//       useEffect(() => {
//     // Smooth scroll to top when page loads
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />
      
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-rracBlue py-20 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h1 className="text-4xl md:text-5xl font-bold mb-6">Research & Innovation</h1>
//           <p className="text-xl max-w-3xl mx-auto">
//             Pioneering the future of healthcare through cutting-edge research and innovative pharmaceutical solutions
//           </p>
//         </div>
//       </section>

//       {/* Intro Section */}
//       <section className="py-16">
//         <div className="container mx-auto px-4">
//           <div className="max-w-3xl mx-auto text-center mb-12">
//             <h2 className="text-3xl font-bold text-rracBlue mb-6">
//               Driving Pharmaceutical Innovation
//             </h2>
//             <p className="text-rracBlack text-lg">
//               At RRAC Healthcare, we invest in cutting-edge pharmaceutical research to develop innovative
//               healthcare solutions and advanced drug formulations. Our dedicated team of scientists and researchers
//               work tirelessly to address global health challenges and improve patient outcomes.
//             </p>
//           </div>

//           {/* Stats Section */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
//             <div className="bg-white p-6 rounded-lg shadow-md text-center border-t-4 border-rracGold">
//               <div className="text-4xl font-bold text-rracBlue mb-2">15+</div>
//               <div className="text-rracBlack font-semibold">Research Partnerships</div>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md text-center border-t-4 border-rracRed">
//               <div className="text-4xl font-bold text-rracBlue mb-2">50+</div>
//               <div className="text-rracBlack font-semibold">Ongoing Projects</div>
//             </div>
//             <div className="bg-white p-6 rounded-lg shadow-md text-center border-t-4 border-rracGold">
//               <div className="text-4xl font-bold text-rracBlue mb-2">12</div>
//               <div className="text-rracBlack font-semibold">Patents Filed</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Research Focus Areas */}
//       <section className="py-16 bg-blue-50">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-rracBlue text-center mb-12">Our Research Focus Areas</h2>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Card 1 */}
//             <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
//               <div className="w-14 h-14 bg-rracRed/10 rounded-full flex items-center justify-center mb-4">
//                 <svg className="w-8 h-8 text-rracRed" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
//                   <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Novel Drug Delivery Systems</h3>
//               <p className="text-rracBlack">
//                 Developing advanced delivery mechanisms including nanotechnology, transdermal patches,
//                 and targeted release formulations to improve drug efficacy and patient compliance.
//               </p>
//             </div>
            
//             {/* Card 2 */}
//             <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
//               <div className="w-14 h-14 bg-rracGold/10 rounded-full flex items-center justify-center mb-4">
//                 <svg className="w-8 h-8 text-rracGold" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Biopharmaceutical Research</h3>
//               <p className="text-rracBlack">
//                 Pioneering work in biologics, biosimilars, and monoclonal antibodies to address complex
//                 diseases with targeted therapeutic approaches.
//               </p>
//             </div>
            
//             {/* Card 3 */}
//             <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
//               <div className="w-14 h-14 bg-rracBlue/10 rounded-full flex items-center justify-center mb-4">
//                 <svg className="w-8 h-8 text-rracBlue" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M9.707 7.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L13 8.586V5a1 1 0 10-2 0v3.586l-1.293-1.293zM11 3a1 1 0 10-2 0v2.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 5.586V3z" />
//                   <path d="M3 5a2 2 0 012-2h1a1 1 0 010 2H5v7h2l1 2h4l1-2h2V5h-1a1 1 0 110-2h1a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Sustainable Manufacturing</h3>
//               <p className="text-rracBlack">
//                 Developing eco-friendly production processes, reducing environmental impact, and implementing
//                 green chemistry principles across our manufacturing operations.
//               </p>
//             </div>
            
//             {/* Card 4 */}
//             <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
//               <div className="w-14 h-14 bg-rracRed/10 rounded-full flex items-center justify-center mb-4">
//                 <svg className="w-8 h-8 text-rracRed" fill="currentColor" viewBox="0 0 20 20">
//                   <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Personalized Medicine</h3>
//               <p className="text-rracBlack">
//                 Exploring genomic medicine and biomarker research to develop tailored treatments
//                 that maximize efficacy while minimizing side effects for individual patients.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Innovation Process */}
//       <section className="py-16">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-rracBlue text-center mb-12">Our Innovation Process</h2>
          
//           <div className="flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-8">
//             {/* Step 1 */}
//             <div className="flex-1 text-center">
//               <div className="w-20 h-20 mx-auto bg-rracGold/20 rounded-full flex items-center justify-center mb-4">
//                 <span className="text-3xl font-bold text-rracGold">1</span>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Discovery & Ideation</h3>
//               <p className="text-rracBlack">
//                 Identifying unmet medical needs and generating innovative concepts through
//                 interdisciplinary collaboration and market analysis.
//               </p>
//             </div>
            
//             {/* Step 2 */}
//             <div className="flex-1 text-center">
//               <div className="w-20 h-20 mx-auto bg-rracRed/20 rounded-full flex items-center justify-center mb-4">
//                 <span className="text-3xl font-bold text-rracRed">2</span>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Research & Development</h3>
//               <p className="text-rracBlack">
//                 Conducting rigorous laboratory research, preclinical studies, and formulation
//                 development to transform ideas into viable therapeutic solutions.
//               </p>
//             </div>
            
//             {/* Step 3 */}
//             <div className="flex-1 text-center">
//               <div className="w-20 h-20 mx-auto bg-rracBlue/20 rounded-full flex items-center justify-center mb-4">
//                 <span className="text-3xl font-bold text-rracBlue">3</span>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Clinical Evaluation</h3>
//               <p className="text-rracBlack">
//                 Conducting phased clinical trials to establish safety, efficacy, and optimal
//                 dosage parameters for new pharmaceutical products.
//               </p>
//             </div>
            
//             {/* Step 4 */}
//             <div className="flex-1 text-center">
//               <div className="w-20 h-20 mx-auto bg-rracGold/20 rounded-full flex items-center justify-center mb-4">
//                 <span className="text-3xl font-bold text-rracGold">4</span>
//               </div>
//               <h3 className="text-xl font-bold text-rracBlue mb-4">Commercialization</h3>
//               <p className="text-rracBlack">
//                 Scaling up production, navigating regulatory pathways, and bringing innovative
//                 treatments to healthcare providers and patients worldwide.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Partnerships Section */}
//       <section className="py-16 bg-gradient-to-r from-rracRed/5 to-rracGold/5">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-rracBlue text-center mb-12">Research Partnerships</h2>
          
//           <div className="max-w-3xl mx-auto">
//             <p className="text-rracBlack text-lg text-center mb-8">
//               We believe in the power of collaboration. Our research partnerships with leading institutions
//               and organizations amplify our impact and accelerate innovation.
//             </p>
            
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//               {/* Partner 1 */}
//               <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center h-24">
//                 <span className="font-bold text-rracBlue">Academic Institutions</span>
//               </div>
              
//               {/* Partner 2 */}
//               <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center h-24">
//                 <span className="font-bold text-rracBlue">Research Organizations</span>
//               </div>
              
//               {/* Partner 3 */}
//               <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center h-24">
//                 <span className="font-bold text-rracBlue">Government Agencies</span>
//               </div>
              
//               {/* Partner 4 */}
//               <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-center h-24">
//                 <span className="font-bold text-rracBlue">Biotech Companies</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-rracBlue text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold mb-6">Join Our Research Initiatives</h2>
//           <p className="text-xl max-w-3xl mx-auto mb-8">
//             Interested in collaborating with our research team or learning more about our innovation programs?
//           </p>
//           <button className="bg-rracGold hover:bg-rracGold/90 text-rracBlue font-bold py-3 px-8 rounded-lg transition-colors">
//             Contact Our Research Team
//           </button>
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
//       `}</style>
//     </div>
//   );
// }


import Header from "../components/Header";
import Footer from "../components/Footer";
import React, { useState, useEffect } from "react";

export default function ResearchPage() {
  const [activeFocus, setActiveFocus] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const focusAreas = [
    {
      title: "Novel Drug Delivery Systems",
      description: "Developing advanced delivery mechanisms including nanotechnology, transdermal patches, and targeted release formulations to improve drug efficacy and patient compliance.",
      icon: "🧬",
      features: [
        "Nanoparticle-based delivery",
        "Transdermal patch technology",
        "Targeted release formulations",
        "Improved bioavailability"
      ],
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Biopharmaceutical Research",
      description: "Pioneering work in biologics, biosimilars, and monoclonal antibodies to address complex diseases with targeted therapeutic approaches.",
      icon: "🔬",
      features: [
        "Monoclonal antibodies",
        "Biosimilars development",
        "Gene therapy research",
        "Cell-based therapeutics"
      ],
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Sustainable Manufacturing",
      description: "Developing eco-friendly production processes, reducing environmental impact, and implementing green chemistry principles across our manufacturing operations.",
      icon: "🌱",
      features: [
        "Green chemistry principles",
        "Waste reduction technologies",
        "Energy-efficient processes",
        "Sustainable sourcing"
      ],
      image: "https://images.unsplash.com/photo-1569163139394-de44cb54d5a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Personalized Medicine",
      description: "Exploring genomic medicine and biomarker research to develop tailored treatments that maximize efficacy while minimizing side effects for individual patients.",
      icon: "🧬",
      features: [
        "Genomic profiling",
        "Biomarker discovery",
        "Tailored therapeutics",
        "Precision dosing"
      ],
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const researchStats = [
    { number: "15+", label: "Research Partnerships", suffix: "Global collaborations" },
    { number: "50+", label: "Ongoing Projects", suffix: "Active research initiatives" },
    { number: "12", label: "Patents Filed", suffix: "Innovation protected" },
    { number: "8", label: "Clinical Trials", suffix: "Current phase studies" }
  ];

  const innovationProcess = [
    {
      step: "1",
      title: "Discovery & Ideation",
      description: "Identifying unmet medical needs and generating innovative concepts through interdisciplinary collaboration and market analysis.",
      icon: "💡",
      color: "from-amber-500 to-orange-500"
    },
    {
      step: "2",
      title: "Research & Development",
      description: "Conducting rigorous laboratory research, preclinical studies, and formulation development to transform ideas into viable therapeutic solutions.",
      icon: "⚗️",
      color: "from-red-500 to-pink-500"
    },
    {
      step: "3",
      title: "Clinical Evaluation",
      description: "Conducting phased clinical trials to establish safety, efficacy, and optimal dosage parameters for new pharmaceutical products.",
      icon: "📊",
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: "4",
      title: "Commercialization",
      description: "Scaling up production, navigating regulatory pathways, and bringing innovative treatments to healthcare providers and patients worldwide.",
      icon: "🚀",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const researchPartners = [
    { name: "Academic Institutions", count: "12+", icon: "🎓" },
    { name: "Research Organizations", count: "8+", icon: "🏛️" },
    { name: "Government Agencies", count: "5+", icon: "🇺🇸" },
    { name: "Biotech Companies", count: "15+", icon: "💊" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Modern Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ 
              backgroundImage: 'url(https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
              backgroundBlendMode: 'overlay'
            }}
          ></div>
        </div>
        
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-white/90 text-lg font-medium">Pioneering Pharmaceutical Innovation</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight">
              Research
              <span className="block bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">
                & Innovation
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-white/90 font-light mb-12 max-w-4xl mx-auto leading-relaxed">
              Shaping the future of healthcare through cutting-edge research and transformative pharmaceutical solutions
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group bg-white text-blue-900 px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-2 shadow-2xl hover:shadow-3xl">
                Explore Research Areas
                <span className="ml-3 group-hover:translate-x-2 transition-transform">⟶</span>
              </button>
              <button className="group border-2 border-white text-white px-10 py-5 rounded-2xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                Partner With Us
              </button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-4 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Floating Stats Bar */}
      <section className="relative -mt-20 z-20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-8 border border-gray-100">
            {researchStats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
                  {stat.number}
                </div>
                <div className="text-gray-900 font-bold text-lg mb-2">{stat.label}</div>
                <div className="text-gray-500 text-sm">{stat.suffix}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <span className="text-blue-600 font-semibold text-lg mb-4 block">OUR MISSION</span>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">
              Driving <span className="text-blue-600">Pharmaceutical</span> Innovation
            </h2>
            <p className="text-2xl text-gray-600 leading-relaxed mb-12">
              At RRAC Healthcare, we invest in cutting-edge pharmaceutical research to develop innovative
              healthcare solutions and advanced drug formulations. Our dedicated team of scientists and researchers
              work tirelessly to address global health challenges and improve patient outcomes.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To be at the forefront of pharmaceutical innovation, transforming patient care through 
                  groundbreaking research and sustainable healthcare solutions.
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Approach</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Combining traditional research excellence with emerging technologies to create 
                  novel therapeutic approaches that address unmet medical needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Focus Areas - Interactive */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg mb-4 block">RESEARCH FOCUS</span>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Research Focus Areas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Exploring the frontiers of pharmaceutical science to develop next-generation healthcare solutions
            </p>
          </div>

          {/* Focus Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {focusAreas.map((area, index) => (
              <button
                key={index}
                onClick={() => setActiveFocus(index)}
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeFocus === index
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-2xl'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {area.title}
              </button>
            ))}
          </div>

          {/* Focus Content */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img 
                  src={focusAreas[activeFocus].image}
                  alt={focusAreas[activeFocus].title}
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center text-3xl">
                  {focusAreas[activeFocus].icon}
                </div>
              </div>
              
              <div>
                <h3 className="text-4xl font-bold text-gray-900 mb-6">
                  {focusAreas[activeFocus].title}
                </h3>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  {focusAreas[activeFocus].description}
                </p>
                
                <div className="grid grid-cols-1 gap-4">
                  {focusAreas[activeFocus].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center bg-white/50 backdrop-blur-sm p-4 rounded-xl">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* Minimalist Numbered Process */}
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-blue-600 font-semibold text-lg mb-4 block">STEP-BY-STEP</span>
        <h2 className="text-5xl font-bold text-gray-900 mb-6">Streamlined Innovation Process</h2>
      </div>

      <div className="space-y-8">
        {[
          {
            number: "01",
            title: "Strategic Discovery & Analysis",
            description: "Comprehensive market research and scientific exploration to identify viable therapeutic opportunities and unmet medical needs.",
            duration: "4-6 weeks",
            outcomes: ["Market Analysis Report", "Feasibility Assessment", "Project Charter"]
          },
          {
            number: "02",
            title: "Advanced Research & Development", 
            description: "Cutting-edge laboratory research, formulation development, and preclinical testing to create innovative therapeutic solutions.",
            duration: "3-6 months",
            outcomes: ["Prototype Formulations", "Stability Data", "Preclinical Results"]
          },
          {
            number: "03",
            title: "Clinical Validation & Testing",
            description: "Rigorous clinical trials and comprehensive testing to establish safety, efficacy, and optimal therapeutic parameters.",
            duration: "6-24 months", 
            outcomes: ["Clinical Trial Reports", "Safety Profiles", "Efficacy Data"]
          },
          {
            number: "04",
            title: "Commercial Scale & Distribution",
            description: "Strategic market entry, regulatory compliance, and global distribution of approved therapeutic solutions.",
            duration: "3-12 months",
            outcomes: ["Regulatory Approvals", "Manufacturing Scale-up", "Market Launch"]
          }
        ].map((step, index) => (
          <div key={index} className="flex gap-8 group">
            {/* Number Indicator */}
            <div className="flex-shrink-0">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                {step.number}
              </div>
            </div>
            
            {/* Content */}
            <div className="flex-1 bg-gray-50 rounded-2xl p-8 group-hover:bg-white group-hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-4">
                    {step.description}
                  </p>
                  
                  <div className="flex items-center text-gray-500 mb-4">
                    <span className="mr-2">⏱️</span>
                    <span className="font-medium">{step.duration}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {step.outcomes.map((outcome, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200">
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Visual Indicator */}
                <div className="lg:w-32 flex lg:flex-col items-center gap-4">
                  <div className="text-4xl text-gray-300">{["🔍", "🧪", "📊", "🚀"][index]}</div>
                  <div className="text-sm text-gray-500 font-medium text-center">
                    Phase {index + 1}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
      {/* Research Partnerships */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg mb-4 block">COLLABORATION</span>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Research Partnerships</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Amplifying innovation through strategic collaborations with leading institutions worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {researchPartners.map((partner, index) => (
              <div key={index} className="group bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {partner.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{partner.name}</h3>
                <div className="text-3xl font-bold text-blue-600 mb-2">{partner.count}</div>
                <div className="text-gray-500">Active partnerships</div>
              </div>
            ))}
          </div>

          {/* Partnership Benefits */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center">
            <h3 className="text-3xl font-bold mb-6">Why Partner With Us?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl mb-4">🚀</div>
                <h4 className="text-xl font-bold mb-3">Accelerated Innovation</h4>
                <p className="text-blue-100">Combine expertise to bring solutions to market faster</p>
              </div>
              <div>
                <div className="text-4xl mb-4">💡</div>
                <h4 className="text-xl font-bold mb-3">Shared Knowledge</h4>
                <p className="text-blue-100">Access cutting-edge research and development capabilities</p>
              </div>
              <div>
                <div className="text-4xl mb-4">🌍</div>
                <h4 className="text-xl font-bold mb-3">Global Impact</h4>
                <p className="text-blue-100">Create solutions that address worldwide health challenges</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Join Our Research Revolution
          </h2>
          <p className="text-2xl text-blue-200 mb-12 max-w-4xl mx-auto leading-relaxed">
            Be part of the next generation of pharmaceutical innovation. Let's collaborate to create 
            transformative healthcare solutions that improve lives worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            <button className="group bg-white text-blue-900 px-12 py-6 rounded-2xl font-semibold text-xl hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-2 shadow-2xl hover:shadow-3xl">
              Partner With Our Team
              <span className="ml-3 group-hover:translate-x-2 transition-transform">⟶</span>
            </button>
            <button className="group border-2 border-white text-white px-12 py-6 rounded-2xl font-semibold text-xl hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              Explore Research Opportunities
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-blue-200 text-lg">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-3"></div>
              World-class research facilities
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-3"></div>
              Cross-disciplinary expertise
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-3"></div>
              Global collaboration network
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}