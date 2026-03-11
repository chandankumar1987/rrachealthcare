// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import React, { useState, useEffect } from "react";

// // Toast Notification Component
// const Toast = ({ message, type, onClose }) => {
//   React.useEffect(() => {
//     const timer = setTimeout(() => {
//       onClose();
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, [onClose]);



//   return (
//     <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
//       type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
//     }`}>
//       <div className="flex items-center space-x-2">
//         <span className="font-medium">{message}</span>
//         <button
//           onClick={onClose}
//           className="ml-2 text-white hover:text-gray-200"
//         >
//           ×
//         </button>
//       </div>
//     </div>
//   );
// };

// const Contact = () => {

//         useEffect(() => {
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }, []);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: ""
//   });
//   const [toast, setToast] = useState({
//     show: false,
//     message: "",
//     type: "success"
//   });
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Validation
//     if (!formData.name || !formData.email || !formData.subject || !formData.message) {
//       showToast("Please fill in all required fields", "error");
//       return;
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(formData.email)) {
//       showToast("Please enter a valid email address", "error");
//       return;
//     }

//     // Simulate form submission
//     console.log("Form submitted:", formData);
    
//     // Show success message
//     showToast("Message sent successfully! We'll get back to you soon.", "success");
//     setIsSubmitted(true);
    
//     // Reset form
//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       subject: "",
//       message: ""
//     });

//     // Reset submission status after 5 seconds
//     setTimeout(() => {
//       setIsSubmitted(false);
//     }, 5000);
//   };

//   const showToast = (message, type) => {
//     setToast({
//       show: true,
//       message,
//       type
//     });
//   };

//   const closeToast = () => {
//     setToast(prev => ({ ...prev, show: false }));
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />
      
//       {/* Toast Notification */}
//       {toast.show && (
//         <Toast 
//           message={toast.message} 
//           type={toast.type} 
//           onClose={closeToast} 
//         />
//       )}

//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 py-16 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
//           <p className="text-xl max-w-3xl mx-auto">
//             Get in touch with our team for product inquiries, partnerships, or career opportunities.
//           </p>
//         </div>
//       </section>

//       {/* Main Content */}
//       <div className="container mx-auto px-4 py-16">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
//           {/* Contact Information */}
//           <div className="lg:col-span-1">
//             <h2 className="text-2xl font-bold text-blue-900 mb-6">Get In Touch</h2>
//             <p className="text-gray-800 mb-8">
//               We're here to answer any questions you may have about our products, services, or company. 
//               Reach out to us and we'll respond as soon as we can.
//             </p>
            
//             <div className="space-y-6">
//               <div className="flex items-start">
//                 <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
//                   <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-blue-900">Address</h3>
//                   <p className="text-gray-700">Rrac Healthcare Pvt Ltd<br />
// 303/A, Ashapalms Society,<br />
// Shiv Shakti Nagar, Dawdi,<br />
// Dombivli (E), Thane (Mumbai), MH - 421203</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start">
//                 <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-4">
//                   <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-blue-900">Phone</h3>
//                   <p className="text-gray-700">+91 9296830042</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start">
//                 <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
//                   <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//                     <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-blue-900">Email</h3>
//                   <p className="text-gray-700">info@rrachealthcare.com<br />support@rrachealthcare.com</p>
//                 </div>
//               </div>
              
//               <div className="flex items-start">
//                 <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
//                   <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h3 className="font-semibold text-blue-900">Business Hours</h3>
//                   <p className="text-gray-700">Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 2:00 PM<br />Sunday: Closed</p>
//                 </div>
//               </div>
//             </div>
            
//             <div className="mt-8">
//               <h3 className="font-semibold text-blue-900 mb-4">Follow Us</h3>
//               <div className="flex space-x-4">
//                 <a href="https://www.facebook.com/share/19WUh1r8mr/" className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors">
//                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M20 10c0-5.523-4.477-10-10-10S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clipRule="evenodd" />
//                   </svg>
//                 </a>
//                 <a href="https://x.com/LtdRrac?t=yh2jXHPX0VQb5lTuUiWcpA&s=08"  className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors">
//                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
//                   </svg>
//                 </a>
                
//               </div>
//             </div>
//           </div>
          
//           {/* Contact Form */}
//           <div className="lg:col-span-2">
//             <div className="bg-white p-8 rounded-lg shadow-md">
//               <h2 className="text-2xl font-bold text-blue-900 mb-6">Send Us a Message</h2>
              
//               {isSubmitted && (
//                 <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
//                   <p>Thank you for your message! We'll get back to you soon.</p>
//                 </div>
//               )}
              
//               <form className="space-y-6" onSubmit={handleSubmit}>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
//                     <input
//                       type="text"
//                       id="name"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                       className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//                       placeholder="Enter your full name"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
//                     <input
//                       type="email"
//                       id="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                       className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//                       placeholder="Enter your email address"
//                     />
//                   </div>
//                 </div>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
//                     <input
//                       type="tel"
//                       id="phone"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//                       placeholder="Enter your phone number"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
//                     <select
//                       id="subject"
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       required
//                       className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//                     >
//                       <option value="">Select a subject</option>
//                       <option value="product-inquiry">Product Inquiry</option>
//                       <option value="partnership">Partnership Opportunity</option>
//                       <option value="career">Career Opportunities</option>
//                       <option value="support">Technical Support</option>
//                       <option value="other">Other</option>
//                     </select>
//                   </div>
//                 </div>
                
//                 <div>
//                   <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message *</label>
//                   <textarea
//                     id="message"
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows="5"
//                     className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-600 focus:border-transparent"
//                     placeholder="How can we help you?"
//                   />
//                 </div>
                
//                 <button
//                   type="submit"
//                   className="bg-blue-700 text-white px-6 py-3 rounded-md hover:bg-red-600 transition-colors font-medium"
//                 >
//                   Send Message
//                 </button>
//               </form>
//             </div>
            
//             {/* Map Section */}
//             <div className="mt-12">
//               <h2 className="text-2xl font-bold text-blue-900 mb-6">Our Location</h2>
//               <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
//                 <div className="text-center">
//                   <svg className="w-16 h-16 text-blue-600 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
//                     <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
//                   </svg>
//                   <p className="text-gray-700">Interactive map would be displayed here</p>
//                   <p className="text-sm text-gray-600 mt-2">Rrac Healthcare Pvt Ltd
// 303/A, Ashapalms Society,
// Shiv Shakti Nagar, Dawdi,
// Dombivli (E), Thane (Mumbai), MH - 421203</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// }

// export default Contact;



import Header from "../components/Header";
import Footer from "../components/Footer";
import React, { useState, useEffect } from "react";

// Enhanced Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-6 right-6 z-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border ${
      type === "success" 
        ? "bg-green-500/95 text-white border-green-400" 
        : "bg-red-500/95 text-white border-red-400"
    } transform animate-slideIn`}>
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          type === "success" ? "bg-green-400" : "bg-red-400"
        }`}>
          {type === "success" ? "✓" : "!"}
        </div>
        <div className="flex-1">
          <span className="font-semibold">{message}</span>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
        >
          ×
        </button>
      </div>
    </div>
  );
};

const Contact = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success"
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showToast("Please fill in all required fields", "error");
      setIsLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showToast("Please enter a valid email address", "error");
      setIsLoading(false);
      return;
    }

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Form submitted:", formData);
      
      // Show success message
      showToast("Message sent successfully! We'll get back to you within 24 hours.", "success");
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });

      // Reset submission status after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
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

  const contactInfo = [
    {
      icon: "📍",
      title: "Visit Our Office",
      description: "Rrac Healthcare Pvt Ltd, 303/A, Ashapalms Society, Shiv Shakti Nagar, Dawdi, Dombivli (E), Thane (Mumbai), MH - 421203",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: "📞",
      title: "Call Us Directly",
      description: "+91 9296830042",
      action: "tel:+919296830042",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: "✉️",
      title: "Email Us",
      description: "info@rrachealthcare.com\nsupport@rrachealthcare.com",
      action: "mailto:info@rrachealthcare.com",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "🕒",
      title: "Business Hours",
      description: "Mon-Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 2:00 PM\nSun: Closed",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://www.facebook.com/share/19WUh1r8mr/",
      icon: "📘",
      color: "hover:bg-blue-600"
    },
    {
      name: "Twitter",
      url: "https://x.com/LtdRrac?t=yh2jXHPX0VQb5lTuUiWcpA&s=08",
      icon: "🐦",
      color: "hover:bg-blue-400"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/20">
      <Header />
      
      {/* Toast Notification */}
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={closeToast} 
        />
      )}

      {/* Modern Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-cyan-900">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ 
              backgroundImage: 'url(https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80)',
              backgroundBlendMode: 'overlay'
            }}
          ></div>
        </div>
        
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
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
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-white/90 text-lg font-medium">We're Here to Help</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Get In
              <span className="block bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            
            <p className="text-2xl text-white/90 font-light mb-8 max-w-3xl mx-auto leading-relaxed">
              Ready to transform healthcare together? Reach out to our team for product inquiries, 
              partnerships, or career opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Grid */}
      <section className="relative -mt-16 z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 h-full">
                  <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center text-2xl text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{info.title}</h3>
                  <p className="text-gray-600 whitespace-pre-line leading-relaxed">{info.description}</p>
                  {info.action && (
                    <a 
                      href={info.action}
                      className="inline-block mt-4 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                    >
                      Contact Now →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
            {/* Contact Form */}
            <div className="lg:order-2">
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="text-center mb-8">
                  <span className="text-blue-600 font-semibold text-lg mb-2 block">SEND US A MESSAGE</span>
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">Let's Start a Conversation</h2>
                  <p className="text-gray-600 text-lg">
                    Fill out the form below and our team will get back to you within 24 hours.
                  </p>
                </div>
                
                {isSubmitted && (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 mb-8 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-2xl text-green-600 mx-auto mb-4">
                      ✓
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent Successfully!</h3>
                    <p className="text-gray-600">Thank you for reaching out. We'll get back to you soon.</p>
                  </div>
                )}
                
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 group-hover:border-blue-300"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="group">
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 group-hover:border-blue-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 group-hover:border-blue-300"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="group">
                      <label htmlFor="subject" className="block text-sm font-semibold text-gray-900 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 group-hover:border-blue-300 appearance-none bg-white"
                      >
                        <option value="">Select a subject</option>
                        <option value="product-inquiry">Product Inquiry</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="career">Career Opportunities</option>
                        <option value="support">Technical Support</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="group">
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 group-hover:border-blue-300 resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:-translate-y-1 ${
                      isLoading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
                    } text-white`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Sending Message...
                      </div>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              </div>
            </div>
            
            {/* Additional Information */}
            <div className="lg:order-1">
              <div className="sticky top-24">
                <div className="mb-12">
                  <span className="text-blue-600 font-semibold text-lg mb-4 block">WHY CHOOSE US</span>
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">Your Trusted Healthcare Partner</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    With over 15 years of experience in the pharmaceutical industry, we're committed to 
                    delivering exceptional healthcare solutions and building lasting partnerships.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                      <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 text-xl mr-4">
                        ✓
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">24/7 Support</h4>
                        <p className="text-gray-600 text-sm">Round-the-clock customer service</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                      <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-xl mr-4">
                        ⚡
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Quick Response</h4>
                        <p className="text-gray-600 text-sm">Typically within 2-4 business hours</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center bg-white rounded-2xl p-4 shadow-lg border border-gray-100">
                      <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 text-xl mr-4">
                        💼
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Expert Team</h4>
                        <p className="text-gray-600 text-sm">Industry professionals with 10+ years experience</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Follow Our Journey</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${social.color} hover:text-white`}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                  <p className="text-gray-600 mt-4 text-sm">
                    Stay updated with our latest innovations and healthcare insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-blue-600 font-semibold text-lg mb-4 block">VISIT US</span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Find Our Location</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Visit our headquarters in Mumbai to discuss your healthcare needs in person.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="grid grid-cols-1 lg:grid-cols-3">
                {/* Map Placeholder with Enhanced Design */}
                <div className="lg:col-span-2 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-white rounded-2xl shadow-2xl flex items-center justify-center text-3xl text-blue-600 mx-auto mb-4">
                        📍
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Interactive Map</h3>
                      <p className="text-gray-600">Location: Dombivli (E), Thane, Mumbai</p>
                    </div>
                  </div>
                </div>
                
                {/* Address Details */}
                <div className="p-8 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                  <h3 className="text-2xl font-bold mb-6">Office Address</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-blue-200 mb-2">Headquarters</h4>
                      <p className="text-white/90 leading-relaxed">
                        Rrac Healthcare Pvt Ltd<br />
                        303/A, Ashapalms Society<br />
                        Shiv Shakti Nagar, Dawdi<br />
                        Dombivli (E), Thane (Mumbai)<br />
                        Maharashtra - 421203
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/20">
                      <h4 className="font-semibold text-blue-200 mb-2">Get Directions</h4>
                      <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1">
                        Open in Maps →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default Contact;