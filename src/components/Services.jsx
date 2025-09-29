import React, { useState } from "react";
import { Link } from "react-router-dom";

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transform transition-all duration-300 ${
      type === "success" 
        ? "bg-green-500 text-white" 
        : "bg-red-500 text-white"
    }`}>
      <div className="flex items-center space-x-2">
        {type === "success" ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        )}
        <span className="font-medium">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 text-white hover:text-gray-200 transition-colors"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: ""
  });
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success" // "success" or "error"
  });

  const services = [
    {
      title: "Pharmaceutical Manufacturing",
      description:
        "State-of-the-art manufacturing facilities producing high-quality medications with strict quality control measures.",
      icon: "🏭",
      features: [
        "WHO-GMP certified manufacturing",
        "Advanced production technology",
        "Strict quality control protocols",
        "Custom formulation development",
        "Scale-up capabilities",
      ],
      image:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "Research & Development",
      description:
        "Innovative R&D programs focused on developing new formulations and improving existing medications.",
      icon: "🔬",
      features: [
        "New drug development",
        "Formulation optimization",
        "Bioavailability studies",
        "Stability testing",
        "Clinical trial support",
      ],
      image:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGhhcm1hY2V1dGljYWwlMjByZXNlYXJjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "Quality Assurance",
      description:
        "Comprehensive quality management systems ensuring all products meet international standards.",
      icon: "✅",
      features: [
        "Quality management systems",
        "Regulatory compliance",
        "Documentation control",
        "Audit preparation",
        "Continuous improvement",
      ],
      image:
        "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHF1YWxpdHklMjBjb250cm9sfGVufDB8fDB8fHww&auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "Distribution Network",
      description:
        "Efficient distribution channels ensuring timely delivery of pharmaceutical products nationwide.",
      icon: "🚚",
      features: [
        "Nationwide distribution",
        "Cold chain management",
        "Inventory management",
        "Order fulfillment",
        "Logistics support",
      ],
      image:
        "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBoYXJtYWNldXRpY2FsJTIwZGlzdHJpYnV0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "Regulatory Affairs",
      description:
        "Expert guidance through complex regulatory requirements for product approvals and compliance.",
      icon: "📋",
      features: [
        "Regulatory strategy",
        "Submission preparation",
        "License maintenance",
        "Compliance monitoring",
        "Audit support",
      ],
      image:
        "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHF1YWxpdHklMjBjb250cm9sfGVufDB8fDB8fHww&auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "Contract Manufacturing",
      description:
        "Custom manufacturing solutions for pharmaceutical companies seeking production partners.",
      icon: "🤝",
      features: [
        "White-label production",
        "Private labeling",
        "Custom formulations",
        "Packaging services",
        "Batch production",
      ],
      image:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3lydXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.service) {
      showToast("Please fill in all fields", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showToast("Please enter a valid email address", "error");
      return;
    }

    // Simulate form submission
    console.log("Form submitted:", formData);
    
    // Show success message
    showToast("Inquiry submitted successfully! We'll contact you soon.", "success");
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      service: ""
    });
  };

  const showToast = (message, type) => {
    setToast({
      show: true,
      message,
      type
    });
  };

  const closeToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  return (
    <div className="py-16 bg-gradient-to-b from-blue-50 to-white">
      {/* Toast Notification */}
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={closeToast} 
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-blue-900 mb-4 relative inline-block">
            Our Pharmaceutical Services
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></span>
          </h2>
          <p className="text-xl text-blue-800 max-w-3xl mx-auto">
            Comprehensive pharmaceutical solutions from research and development
            to manufacturing and distribution.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl cursor-pointer border ${
                activeService === index
                  ? "border-orange-400"
                  : "border-blue-100"
              }`}
              onClick={() => setActiveService(index)}
            >
              {/* Service Icon */}
              <div className="p-6 bg-gradient-to-br from-blue-700 to-blue-900 text-center">
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="text-xl font-bold text-white">
                  {service.title}
                </h3>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <p className="text-blue-800 mb-4">{service.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-blue-900 mb-2">
                    Key Features:
                  </h4>
                  <ul className="space-y-2">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg
                          className="h-5 w-5 text-green-500 mr-2 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-sm text-blue-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/services"
                  className="w-full inline-block text-center py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-sm rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-2xl p-8 shadow-lg text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Partner With Us</h3>
              <p className="mb-6 text-blue-100">
                Whether you need contract manufacturing, distribution services,
                or custom formulations, our team of experts is ready to support
                your pharmaceutical needs.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <svg
                    className="h-5 w-5 text-orange-400 mr-2 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Over 10 years of pharmaceutical experience</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="h-5 w-5 text-orange-400 mr-2 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>WHO-GMP certified facilities</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="h-5 w-5 text-orange-400 mr-2 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Nationwide distribution network</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-700/30 p-6 rounded-2xl backdrop-blur-sm border border-blue-500/20">
              <h4 className="text-xl font-semibold mb-4">
                Request More Information
              </h4>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-1 text-blue-100">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg bg-blue-700/20 border border-blue-400/30 focus:outline-none focus:ring-2 focus:ring-orange-400 text-white placeholder-blue-200"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-blue-100">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg bg-blue-700/20 border border-blue-400/30 focus:outline-none focus:ring-2 focus:ring-orange-400 text-white placeholder-blue-200"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-blue-100">
                    Service Interest
                  </label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg bg-blue-700/20 border border-blue-400/30 focus:outline-none focus:ring-2 focus:ring-orange-400 text-white"
                  >
                    <option value="" className="text-blue-900">Select a service</option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title} className="text-blue-900">
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;