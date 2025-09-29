import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(0);
  const [activeTab, setActiveTab] = useState("all");
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  useEffect(() => {
    // Smooth scroll to top when page loads
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const services = [
    {
      title: "Pharmaceutical Manufacturing",
      description: "State-of-the-art manufacturing facilities producing high-quality medications with strict quality control measures.",
      icon: "🏭",
      category: "manufacturing",
      features: [
        "WHO-GMP certified manufacturing",
        "Advanced production technology",
        "Strict quality control protocols",
        "Custom formulation development",
        "Scale-up capabilities",
        "Batch record documentation"
      ],
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lyd极B8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60",
      benefits: [
        "Reduced time-to-market for new products",
        "Cost-effective manufacturing solutions",
        "Consistent product quality",
        "Regulatory compliance assurance"
      ],
      process: [
        "Raw material sourcing and testing",
        "Formulation and production",
        "Quality control and testing",
        "Packaging and labeling",
        "Final product release"
      ],
      technologies: [
        "High-speed tablet compression",
        "Automatic capsule filling",
        "Liquid filling and packaging",
        "Blister packaging",
        "Quality control instrumentation"
      ]
    },
    {
      title: "Research & Development",
      description: "Innovative R&D programs focused on developing new formulations and improving existing medications.",
      icon: "🔬",
      category: "rd",
      features: [
        "New drug development",
        "Formulation optimization",
        "Bioavailability studies",
        "Stability testing",
        "Clinical trial support",
        "Technology transfer"
      ],
      image: "https://images.unsplash.com/photo-1559757148-5极350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGhhcm1hY2V1dGljYWwlMjByZXNlYXJjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=600&q=60",
      benefits: [
        "Innovative product pipeline",
        "Enhanced therapeutic efficacy",
        "Improved patient compliance",
        "Competitive market advantage"
      ],
      process: [
        "Concept development and research",
        "Formulation design and development",
        "Pre-clinical studies",
        "Clinical trial planning",
        "Regulatory submission support"
      ],
      technologies: [
        "HPLC and analytical instrumentation",
        "Dissolution testing equipment",
        "Stability chambers",
        "Particle size analyzers",
        "Bioanalytical equipment"
      ]
    },
    {
      title: "Quality Assurance & Control",
      description: "Comprehensive quality management systems ensuring all products meet international standards.",
      icon: "✅",
      category: "quality",
      features: [
        "Quality management systems",
        "Regulatory compliance",
        "Documentation control",
        "Aud极 preparation",
        "Continuous improvement",
        "Quality risk management"
      ],
      image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHF1YWxpdHklMjBjb250cm9sfGVufDB8fDB8fHww&auto=format&fit=crop&w=600&q=60",
      benefits: [
        "Zero defect manufacturing",
        "Regulatory audit readiness",
        "Enhanced product safety",
        "Customer confidence building"
      ],
      process: [
        "Quality system implementation",
        "Documentation and record keeping",
        "Audit and inspection readiness",
        "Continuous improvement programs",
        "Quality risk management"
      ],
      technologies: [
        "Quality management software",
        "Document management systems",
        "Laboratory information systems",
        "Statistical process control tools",
        "Risk assessment software"
      ]
    },
    // ... other services with similar expanded structure
  ];

  const serviceCategories = [
    { id: "all", name: "All Services" },
    { id: "manufacturing", name: "Manufacturing" },
    { id: "rd", name: "R&D" },
    { id: "quality", name: "Quality" },
    { id: "distribution", name: "Distribution" },
    { id: "regulatory", name: "Regulatory" }
  ];

  const filteredServices = activeTab === "all" 
    ? services 
    : services.filter(service => service.category === activeTab);

  const certifications = [
    {
      title: "WHO-GMP Certified",
      description: "Our facilities meet World Health Organization Good Manufacturing Practice standards",
      icon: "🌍"
    },
    {
      title: "ISO 9001:2015",
      description: "Certified quality management system ensuring consistent product quality",
      icon极: "📝"
    },
    {
      title: "ISO 13485:2016",
      description: "Medical devices quality management system certification",
      icon: "⚕️"
    },
    {
      title: "FDA Approved",
      description: "Select facilities approved by the US Food and Drug Administration",
      icon: "🇺🇸"
    }
  ];

  const openServiceModal = (service) => {
    setSelectedService(service);
    setShowServiceModal(true);
  };

  const closeServiceModal = () => {
    setShowServiceModal(false);
    setSelectedService(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-900 via-blue-800 to-rracBlue text-white">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1581091226033-d5c48150极baa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZ极WFyY2h8MTB8fHJlZ3VsYXRvcnklMjBhZmZhaXJzfGVufDB8fDB8fHww&auto=format&fit=crop&w=1600&q=60)' }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Pharmaceutical Services</h1>
            <p className="text-xl md:text-2xl font-light">
              End-to-end solutions from research and development to manufacturing and global distribution
            </p>
          </div>
        </div>
      </section>

      {/* Services Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-rracBlue mb-6">Comprehensive Pharmaceutical Solutions</h2>
            <p className="text-lg text-rracBlack mb-6">
              At RRAC Healthcare, we provide integrated pharmaceutical services that span the entire product lifecycle. 
              With over 15 years of experience and state-of-the-art facilities, we deliver excellence at every step.
            </p>
            <p className="text-lg text-rracBlack">
              Our team of 200+ experts includes scientists, regulatory affairs specialists, quality assurance professionals, 
              and supply chain managers working together to bring innovative healthcare solutions to market.
            </p>
          </div>
        </div>
      </section>

      {/* Services Filter */}
      <section className="py-8 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {serviceCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-colors ${
                  activeTab === category.id 
                    ? 'bg-rracBlue text-white' 
                    : 'bg-white text-rracBlue hover:bg-blue-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-rracBlue mb-12">Our Service Offerings</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl cursor-pointer border ${
                  activeService === index ? 'border-rracGold' : 'border-gray-100'
                }`}
                onClick={() => setActiveService(index)}
              >
                {/* Service Icon */}
                <div className="p-6 bg-gradient-to-br from-rracBlue to-blue-800 text-center">
                  <div className="text-4xl mb-3">{service.icon}</div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                </div>
                
                {/* Service Content */}
                <div className="p-6">
                  <p className="text-rracBlack mb-4 text-sm">{service.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-rrac极lue mb-2">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-rracBlack">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button 
                    onClick={() => openServiceModal(service)}
                    className="w-full py-2.5 bg-rracBlue text-white font-semibold text-sm rounded-lg hover:bg-blue-800 transition-all duration-300"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {showServiceModal && selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-rracBlue">{selectedService.title}</h3>
              <button onClick={closeServiceModal} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <img 
                    src={selectedService.image} 
                    alt={selectedService.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                
                <div>
                  <div className="flex items-center mb-6">
                    <span className="text-3xl mr-4">{selectedService.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-rracBlue">{selectedService.title}</h3>
                      <p className="text-rracBlack mt-2">{selectedService.description}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-rracBlue mb-3">Key Benefits:</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {selectedService.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start bg-blue-50 p-3 rounded-lg">
                          <svg className="h-5 w-5 text-rracGold mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-rracBlack">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-lg font-semibold text-rracBlue mb-3">Service Features:</h4>
                  <ul className="space-y-2">
                    {selectedService.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4极19 7" />
                        </svg>
                        <span className="text-rracBlack">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-rracBlue mb-3">Process Overview:</h4>
                  <ol className="space-y-2">
                    {selectedService.process.map((step, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="bg-rracBlue text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5 flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-rracBlack">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-rracBlue mb-3">Technologies & Equipment:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedService.technologies.map((tech, idx) => (
                    <div key={idx} className="flex items-center bg-gray-50 p-3 rounded-lg">
                      <svg className="h-5 w-5 text-rracRed mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="text-rracBlack">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="px-6 py-3 bg-rracRed text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-md">
                  Request Quote
                </button>
                <button className="px-6 py-3 bg-white border border-rracBlue text-rracBlue font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300">
                  Download Brochure
                </button>
                <button className="px-6 py-3 bg-rracGold text-rracBlue font-semibold rounded-lg hover:bg-yellow-500 transition-all duration-300">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rest of the page content remains the same */}
      {/* Certifications Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-rracBlue mb-12">Our Certifications & Accreditations</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-blue-50 p-6 rounded-xl text-center border-t-4 border-rracGold">
                <div className="text-4极 mb-4">{cert.icon}</div>
                <h3 className="text-xl font-semib极 text-rracBlue mb-3">{cert.title}</h3>
                <p className="text-rracBlack">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-rracBlue mb-12">Our Service Process</h2>
          
          <div className="flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-8">
            {/* Step 1 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 mx-auto bg-rracGold/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-rracGold">1</span>
              </div>
              <h3 className="text-xl font-bold text-rracBlue mb-4">Consultation & Planning</h3>
              <p className="text-rracBlack">
                We begin by understanding your specific needs and requirements through detailed consultations.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 mx-auto bg-rracRed/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-rrac极d">2</span>
              </div>
              <h3 className="text-xl font-bold text-rracBlue mb-4">Implementation</h3>
              <p className="text-rracBlack">
                Our expert team executes the plan with precision, ensuring quality standards are met at every step.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 mx-auto bg-rracBlue/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-rracBlue">3</span>
              </div>
              <h3 className="text-xl font-bold text-rracBlue mb-4">Quality Assurance</h3>
              <p className="text-rracBlack">
                Rigorous testing and quality checks ensure all products and services meet the highest standards.
              </p>
            </div>
            
            {/* Step 4 */}
            <div className="flex-1 text-center">
              <div className="w-20 h-20 mx-auto bg-rracGold/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-rracGold">4</span>
              </div>
              <h3 className="text-xl font-bold text-rracBlue mb-4">Delivery & Support</h3>
              <p className="text-rracBlack">
                We deliver the final product and provide ongoing support to ensure complete satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Case Studies Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-rracBlue mb-12">Success Stories</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-rracGold rounded-full flex items-center justify-center text-white font-bold mr-4">
                  A
                </div>
                <div>
                  <h3 className="font-semibold text-rracBlue">Accelerated Drug Development</h3>
                  <p className="text-sm text-rracBlack">For a major pharmaceutical company</p>
                </div>
              </div>
              <p className="text-rracBlack mb-4">
                Reduced time-to-market by 40% through our integrated R&D and regulatory services, 
                helping bring a critical cardiovascular drug to market ahead of schedule.
              </p>
              <div className="flex items-center">
                <span className="text-rracGold font-bold">Result:</span>
                <span className="ml-2 text-rracBlack">$12M in additional revenue</span>
              </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-rracRed rounded-full flex items-center justify-center text-white font-bold mr-4">
                  B
                </div>
                <div>
                  <h3 className="font-semibold text-rracBlue">Global Distribution Network</h3>
                  <p className="text-sm text-rracBlack">For极 biotech startup</p>
                </div>
              </div>
              <p className="text-rracBlack mb-4">
                Established distribution channels in 15 new countries within 18 months, 
                enabling rapid international expansion without significant capital investment.
              </p>
              <div className="flex items-center">
                <span className="text-rracGold font-bold">Result:</span>
                <span className="ml-2 text-rracBlack">300% market reach expansion</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-rracBlue text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose Our Services?</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="font-semibold">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="font-semibold">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="font-semibold">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="font-semibold">Experts</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-rracBlue mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-rracBlack mb-8 max-w-3xl mx-auto">
            Contact our team today to discuss how our pharmaceutical services can support your business goals.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-rracBlue text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
              Request Consultation
            </button>
            <button className="border border-rracBlue text-rracBlue px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
              Download Brochure
            </button>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Add custom styles for the color scheme */}
      <style jsx>{`
        :root {
          --rracRed: #e63946;
          --rracGold: #fca311;
          --rracBlue: #1d3557;
          --rracBlack: #333333;
        }
        
        .text-rracRed { color: #e63946; }
        .bg-rracRed { background-color: #e63946; }
        .border-rracRed { border-color: #e63946; }
        
        .text-rracGold { color: #fca311; }
        .bg-rracGold { background-color: #fca311; }
        .border-rracGold { border-color: #fca311; }
        
        .text-rracBlue { color: #1d3557; }
        .bg-rracBlue { background-color: #1d3557; }
        .border-rracBlue { border-color: #1d3557; }
        
        .text-rracBlack { color: #333333; }
      `}</style>
    </div>
  );
}

// import React, { useState, useEffect } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";

// export default function ServicesPage() {
//   const [activeTab, setActiveTab] = useState("all");
//   const [showServiceModal, setShowServiceModal] = useState(false);
//   const [selectedService, setSelectedService] = useState(null);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
    
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 100);
//     };
    
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const services = [
//     {
//       title: "Pharmaceutical Manufacturing",
//       description: "State-of-the-art manufacturing facilities producing high-quality medications with strict quality control measures.",
//       icon: "🏭",
//       category: "manufacturing",
//       features: [
//         "WHO-GMP certified manufacturing",
//         "Advanced production technology",
//         "Strict quality control protocols",
//         "Custom formulation development",
//         "Scale-up capabilities",
//         "Batch record documentation"
//       ],
//       image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
//       benefits: [
//         "Reduced time-to-market for new products",
//         "Cost-effective manufacturing solutions",
//         "Consistent product quality",
//         "Regulatory compliance assurance"
//       ],
//       process: [
//         "Raw material sourcing and testing",
//         "Formulation and production",
//         "Quality control and testing",
//         "Packaging and labeling",
//         "Final product release"
//       ],
//       technologies: [
//         "High-speed tablet compression",
//         "Automatic capsule filling",
//         "Liquid filling and packaging",
//         "Blister packaging",
//         "Quality control instrumentation"
//       ]
//     },
//     {
//       title: "Research & Development",
//       description: "Innovative R&D programs focused on developing new formulations and improving existing medications.",
//       icon: "🔬",
//       category: "rd",
//       features: [
//         "New drug development",
//         "Formulation optimization",
//         "Bioavailability studies",
//         "Stability testing",
//         "Clinical trial support",
//         "Technology transfer"
//       ],
//       image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
//       benefits: [
//         "Innovative product pipeline",
//         "Enhanced therapeutic efficacy",
//         "Improved patient compliance",
//         "Competitive market advantage"
//       ],
//       process: [
//         "Concept development and research",
//         "Formulation design and development",
//         "Pre-clinical studies",
//         "Clinical trial planning",
//         "Regulatory submission support"
//       ],
//       technologies: [
//         "HPLC and analytical instrumentation",
//         "Dissolution testing equipment",
//         "Stability chambers",
//         "Particle size analyzers",
//         "Bioanalytical equipment"
//       ]
//     },
//     {
//       title: "Quality Assurance & Control",
//       description: "Comprehensive quality management systems ensuring all products meet international standards.",
//       icon: "✅",
//       category: "quality",
//       features: [
//         "Quality management systems",
//         "Regulatory compliance",
//         "Documentation control",
//         "Audit preparation",
//         "Continuous improvement",
//         "Quality risk management"
//       ],
//       image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
//       benefits: [
//         "Zero defect manufacturing",
//         "Regulatory audit readiness",
//         "Enhanced product safety",
//         "Customer confidence building"
//       ],
//       process: [
//         "Quality system implementation",
//         "Documentation and record keeping",
//         "Audit and inspection readiness",
//         "Continuous improvement programs",
//         "Quality risk management"
//       ],
//       technologies: [
//         "Quality management software",
//         "Document management systems",
//         "Laboratory information systems",
//         "Statistical process control tools",
//         "Risk assessment software"
//       ]
//     },
//     {
//       title: "Regulatory Affairs",
//       description: "Expert guidance through complex regulatory landscapes for global market access.",
//       icon: "📋",
//       category: "regulatory",
//       features: [
//         "Regulatory strategy development",
//         "Submission management",
//         "Compliance monitoring",
//         "Post-market surveillance",
//         "Labeling compliance",
//         "Audit support"
//       ],
//       image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
//       benefits: [
//         "Faster regulatory approvals",
//         "Global market access",
//         "Reduced compliance risks",
//         "Expert regulatory guidance"
//       ],
//       process: [
//         "Regulatory assessment",
//         "Document preparation",
//         "Submission planning",
//         "Agency communication",
//         "Approval management"
//       ],
//       technologies: [
//         "Regulatory information systems",
//         "Electronic submission tools",
//         "Document management platforms",
//         "Compliance tracking software"
//       ]
//     }
//   ];

//   const serviceCategories = [
//     { id: "all", name: "All Services" },
//     { id: "manufacturing", name: "Manufacturing" },
//     { id: "rd", name: "Research & Development" },
//     { id: "quality", name: "Quality Assurance" },
//     { id: "regulatory", name: "Regulatory Affairs" }
//   ];

//   const certifications = [
//     {
//       title: "WHO-GMP Certified",
//       description: "Our facilities meet World Health Organization Good Manufacturing Practice standards",
//       icon: "🌍"
//     },
//     {
//       title: "ISO 9001:2015",
//       description: "Certified quality management system ensuring consistent product quality",
//       icon: "📝"
//     },
//     {
//       title: "ISO 13485:2016",
//       description: "Medical devices quality management system certification",
//       icon: "⚕️"
//     },
//     {
//       title: "FDA Approved",
//       description: "Select facilities approved by the US Food and Drug Administration",
//       icon: "🇺🇸"
//     }
//   ];

//   const filteredServices = activeTab === "all" 
//     ? services 
//     : services.filter(service => service.category === activeTab);

//   const openServiceModal = (service) => {
//     setSelectedService(service);
//     setShowServiceModal(true);
//     document.body.style.overflow = 'hidden';
//   };

//   const closeServiceModal = () => {
//     setShowServiceModal(false);
//     setSelectedService(null);
//     document.body.style.overflow = 'unset';
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       <Header />
      
//       {/* Modern Hero Section */}
//       <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
//           <div 
//             className="absolute inset-0 bg-cover bg-center opacity-20"
//             style={{ 
//               backgroundImage: 'url(https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
//               backgroundBlendMode: 'overlay'
//             }}
//           ></div>
//         </div>
        
//         <div className="absolute inset-0 bg-black/40"></div>
        
//         <div className="container mx-auto px-4 relative z-10">
//           <div className="max-w-4xl mx-auto text-center">
//             <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
//               <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
//               <span className="text-white/90 text-sm font-medium">Trusted by 500+ Pharmaceutical Companies</span>
//             </div>
            
//             <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
//               Pharmaceutical
//               <span className="block bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
//                 Excellence
//               </span>
//             </h1>
            
//             <p className="text-xl md:text-2xl text-white/90 font-light mb-8 max-w-3xl mx-auto leading-relaxed">
//               End-to-end solutions from research and development to manufacturing and global distribution. 
//               Your partner in healthcare innovation.
//             </p>
            
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <button className="group bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 shadow-2xl hover:shadow-3xl">
//                 Explore Services
//                 <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
//               </button>
//               <button className="group border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
//                 Schedule Consultation
//               </button>
//             </div>
//           </div>
//         </div>
        
//         {/* Scroll Indicator */}
//         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
//             <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
//           </div>
//         </div>
//       </section>

//       {/* Stats Bar */}
//       <section className="relative -mt-16 z-20">
//         <div className="container mx-auto px-4">
//           <div className="bg-white rounded-2xl shadow-2xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
//             {[
//               { number: "15+", label: "Years Experience" },
//               { number: "25+", label: "Products Developed" },
//               { number: "2+", label: "Countries Served" },
//               { number: "50+", label: "Expert Team" }
//             ].map((stat, index) => (
//               <div key={index} className="text-center group">
//                 <div className="text-3xl lg:text-4xl font-bold text-blue-900 mb-2 group-hover:scale-110 transition-transform duration-300">
//                   {stat.number}
//                 </div>
//                 <div className="text-gray-600 font-medium">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Services Introduction */}
//       <section className="py-20 bg-gradient-to-b from-white to-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center mb-16">
//             <span className="text-blue-600 font-semibold mb-4 block">OUR SERVICES</span>
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
//               Comprehensive <span className="text-blue-600">Pharmaceutical</span> Solutions
//             </h2>
//             <p className="text-xl text-gray-600 leading-relaxed">
//               At RRAC Healthcare, we provide integrated pharmaceutical services that span the entire product lifecycle. 
//               With cutting-edge technology and unparalleled expertise, we deliver excellence at every step.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Sticky Filter Bar */}
//       <section className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-all duration-300 ${isScrolled ? 'py-4 shadow-lg' : 'py-6'}`}>
//         <div className="container mx-auto px-4">
//           <div className="flex flex-wrap justify-center gap-3">
//             {serviceCategories.map(category => (
//               <button
//                 key={category.id}
//                 onClick={() => setActiveTab(category.id)}
//                 className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${
//                   activeTab === category.id 
//                     ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Modern Services Grid */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {filteredServices.map((service, index) => (
//               <div 
//                 key={index}
//                 className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100"
//                 onClick={() => openServiceModal(service)}
//               >
//                 <div className="relative overflow-hidden">
//                   <img 
//                     src={service.image} 
//                     alt={service.title}
//                     className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//                   <div className="absolute bottom-6 left-6">
//                     <div className="text-3xl mb-2">{service.icon}</div>
//                     <h3 className="text-2xl font-bold text-white">{service.title}</h3>
//                   </div>
//                   <div className="absolute top-6 right-6">
//                     <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-all duration-300">
//                       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                       </svg>
//                     </div>
//                   </div>
//                 </div>
                
//                 <div className="p-8">
//                   <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
//                   <div className="mb-6">
//                     <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">Key Features</h4>
//                     <div className="grid grid-cols-1 gap-3">
//                       {service.features.slice(0, 4).map((feature, idx) => (
//                         <div key={idx} className="flex items-center">
//                           <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
//                           <span className="text-gray-700 text-sm">{feature}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
                  
//                   <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
//                     Explore Service Details
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Service Detail Modal */}
//       {showServiceModal && selectedService && (
//         <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
//           <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
//             {/* Header */}
//             <div className="relative">
//               <img 
//                 src={selectedService.image} 
//                 alt={selectedService.title}
//                 className="w-full h-64 object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              
//               <div className="absolute bottom-6 left-8">
//                 <div className="flex items-center gap-4 mb-4">
//                   <div className="text-4xl">{selectedService.icon}</div>
//                   <h3 className="text-3xl font-bold text-white">{selectedService.title}</h3>
//                 </div>
//                 <p className="text-white/90 text-lg max-w-2xl">{selectedService.description}</p>
//               </div>
              
//               <button 
//                 onClick={closeServiceModal}
//                 className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-gray-900 transition-all duration-300"
//               >
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             </div>
            
//             {/* Content */}
//             <div className="flex-1 overflow-y-auto">
//               <div className="p-8">
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//                   {/* Benefits */}
//                   <div>
//                     <h4 className="text-xl font-bold text-gray-900 mb-4">Key Benefits</h4>
//                     <div className="space-y-3">
//                       {selectedService.benefits.map((benefit, idx) => (
//                         <div key={idx} className="flex items-start bg-blue-50 p-4 rounded-xl">
//                           <svg className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                           </svg>
//                           <span className="text-gray-700">{benefit}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
                  
//                   {/* Features */}
//                   <div>
//                     <h4 className="text-xl font-bold text-gray-900 mb-4">Service Features</h4>
//                     <div className="grid grid-cols-1 gap-3">
//                       {selectedService.features.map((feature, idx) => (
//                         <div key={idx} className="flex items-center">
//                           <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
//                           <span className="text-gray-700">{feature}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* Process & Technologies */}
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//                   <div>
//                     <h4 className="text-xl font-bold text-gray-900 mb-4">Process Overview</h4>
//                     <ol className="space-y-3">
//                       {selectedService.process.map((step, idx) => (
//                         <li key={idx} className="flex items-start">
//                           <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">
//                             {idx + 1}
//                           </span>
//                           <span className="text-gray-700 pt-1">{step}</span>
//                         </li>
//                       ))}
//                     </ol>
//                   </div>
                  
//                   <div>
//                     <h4 className="text-xl font-bold text-gray-900 mb-4">Technologies & Equipment</h4>
//                     <div className="grid grid-cols-1 gap-3">
//                       {selectedService.technologies.map((tech, idx) => (
//                         <div key={idx} className="flex items-center bg-gray-50 p-3 rounded-lg">
//                           <svg className="w-5 h-5 text-purple-600 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                           </svg>
//                           <span className="text-gray-700">{tech}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* CTA Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
//                   <button className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
//                     Request Custom Quote
//                   </button>
//                   <button className="flex-1 py-4 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300">
//                     Download Service Brochure
//                   </button>
//                   <button className="flex-1 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
//                     Schedule Consultation
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Certifications Section */}
//       <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <span className="text-blue-600 font-semibold mb-4 block">CERTIFICATIONS</span>
//             <h2 className="text-4xl font-bold text-gray-900 mb-6">Trusted & Certified Excellence</h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Our commitment to quality is validated by international certifications and accreditations
//             </p>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {certifications.map((cert, index) => (
//               <div 
//                 key={index} 
//                 className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 text-center"
//               >
//                 <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
//                   {cert.icon}
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-4">{cert.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{cert.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Process Section */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <span className="text-blue-600 font-semibold mb-4 block">OUR PROCESS</span>
//             <h2 className="text-4xl font-bold text-gray-900 mb-6">Streamlined Excellence</h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               A seamless journey from concept to delivery, ensuring pharmaceutical excellence at every step
//             </p>
//           </div>

//           <div className="relative">
//             {/* Timeline Line */}
//             <div className="absolute left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 w-4/5 top-20 hidden lg:block rounded-full"></div>
            
//             <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
//               {[
//                 { step: "1", title: "Consultation & Planning", desc: "Detailed consultations to understand your needs and create customized solutions", icon: "📋", color: "blue" },
//                 { step: "2", title: "Implementation", desc: "Precise execution with quality standards met at every process step", icon: "⚙️", color: "purple" },
//                 { step: "3", title: "Quality Assurance", desc: "Rigorous testing ensuring products meet highest international standards", icon: "✅", color: "cyan" },
//                 { step: "4", title: "Delivery & Support", desc: "Final delivery with ongoing support for complete satisfaction", icon: "🚀", color: "green" }
//               ].map((item, index) => (
//                 <div key={index} className="group text-center transform transition-all duration-500 hover:scale-105">
//                   <div className="relative mb-6">
//                     <div className={`w-20 h-20 mx-auto bg-gradient-to-br from-${item.color}-500/20 to-${item.color}-600/20 rounded-2xl flex items-center justify-center mb-4 transform transition-all duration-300 group-hover:shadow-2xl group-hover:from-${item.color}-500/30 group-hover:to-${item.color}-600/30`}>
//                       <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
//                         <span className="text-2xl font-bold text-gray-700">{item.step}</span>
//                       </div>
//                     </div>
//                     <div className={`absolute -top-2 -right-2 w-10 h-10 bg-${item.color}-500 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-lg`}>
//                       {item.icon}
//                     </div>
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
//                     {item.title}
//                   </h3>
//                   <p className="text-gray-600 text-sm leading-relaxed">
//                     {item.desc}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Final CTA Section */}
//       <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">
//             Ready to Transform Your Pharmaceutical Operations?
//           </h2>
//           <p className="text-xl text-blue-200 mb-8 max-w-3xl mx-auto leading-relaxed">
//             Join 500+ pharmaceutical companies who trust us with their most critical operations. 
//             Let's discuss how we can support your business goals with excellence and innovation.
//           </p>
          
//           <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
//             <button className="group bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 shadow-2xl hover:shadow-3xl">
//               Start Your Project
//               <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
//             </button>
//             <button className="group border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
//               Download Service Portfolio
//             </button>
//           </div>
          
//           <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-blue-200 text-sm">
//             <div className="flex items-center">
//               <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
//               No commitment required
//             </div>
//             <div className="flex items-center">
//               <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
//               Expert consultation included
//             </div>
//             <div className="flex items-center">
//               <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
//               Customized solutions
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// }