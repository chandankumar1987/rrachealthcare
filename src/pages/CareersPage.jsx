// src/pages/CareersPage.jsx
import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CareersPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState(null);

   useEffect(() => {
    // Smooth scroll to top when page loads
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  
  const positions = {
    all: [
      {
        id: 1,
        title: "Junior Sales Manager",
        department: "Sales",
        location: "Mumbai",
        type: "Full-time",
        experience: "2+ years",
        description: "Drive sales in assigned territory and build strong customer relationships.",
        requirements: [
          "Graduate in Life Sciences / Business / Pharma",
          "2+ years pharma sales experience",
          "Excellent communication and negotiation skills",
          "Willingness to travel within assigned territory"
        ]
      },
      {
        id: 2,
        title: "Senior Sales Manager",
        department: "Sales",
        location: "Delhi",
        type: "Full-time",
        experience: "5+ years",
        description: "Lead sales strategy, manage teams, and expand market presence.",
        requirements: [
          "Postgraduate / Graduate in Pharma or Business",
          "5+ years pharma sales management",
          "Proven track record of meeting sales targets",
          "Team leadership experience"
        ]
      },
      {
        id: 3,
        title: "Medical Representative (MR)",
        department: "Sales",
        location: "Multiple Cities",
        type: "Full-time",
        experience: "1-3 years",
        description: "Promote and sell products to healthcare professionals and meet sales targets.",
        requirements: [
          "Graduate in Life Sciences / Pharmacy",
          "1–3 years pharma sales experience",
          "Knowledge of medical terminology",
          "Strong presentation skills"
        ]
      },
      {
        id: 4,
        title: "Quality Control Analyst",
        department: "Quality Assurance",
        location: "Hyderabad",
        type: "Full-time",
        experience: "3+ years",
        description: "Ensure product quality through rigorous testing and analysis.",
        requirements: [
          "M.Sc./B.Sc. in Chemistry or related field",
          "3+ years in pharmaceutical quality control",
          "Knowledge of GMP and regulatory standards",
          "Experience with analytical instruments"
        ]
      },
      {
        id: 5,
        title: "Research Scientist",
        department: "R&D",
        location: "Bangalore",
        type: "Full-time",
        experience: "4+ years",
        description: "Develop new formulations and improve existing products.",
        requirements: [
          "Ph.D./M.Pharm in Pharmaceutical Sciences",
          "4+ years in pharmaceutical R&D",
          "Experience with formulation development",
          "Knowledge of regulatory requirements"
        ]
      },
      {
        id: 6,
        title: "Regulatory Affairs Specialist",
        department: "Regulatory Affairs",
        location: "Mumbai",
        type: "Full-time",
        experience: "3+ years",
        description: "Manage regulatory submissions and ensure compliance.",
        requirements: [
          "Degree in Pharmacy or Life Sciences",
          "3+ years in regulatory affairs",
          "Knowledge of FDA/EMA regulations",
          "Experience with dossier preparation"
        ]
      }
    ],
    sales: [1, 2, 3],
    quality: [4],
    research: [5],
    regulatory: [6]
  };

  const benefits = [
    {
      title: "Competitive Compensation",
      description: "Industry-standard salary with performance bonuses",
      icon: "💰"
    },
    {
      title: "Health & Wellness",
      description: "Comprehensive health insurance for you and your family",
      icon: "🏥"
    },
    {
      title: "Learning & Development",
      description: "Continuous training and skill enhancement programs",
      icon: "📚"
    },
    {
      title: "Work-Life Balance",
      description: "Flexible working hours and generous leave policy",
      icon: "⚖️"
    },
    {
      title: "Career Growth",
      description: "Clear progression paths and promotion opportunities",
      icon: "📈"
    },
    {
      title: "Retirement Plans",
      description: "Provident fund and retirement benefits",
      icon: "👵"
    }
  ];

  const handleApplyClick = (position) => {
    setSelectedPosition(position);
    setShowApplicationForm(true);
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    alert(`Application submitted for ${selectedPosition.title}`);
    setShowApplicationForm(false);
  };

  const filteredPositions = positions[activeTab] === "all" 
    ? positions.all 
    : positions.all.filter(position => positions[activeTab].includes(position.id));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-rracBlue py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Build Your Future With Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Join a passionate team that is redefining healthcare. We are hiring
            dedicated professionals who want to grow their careers in the
            pharmaceutical industry.
          </p>
          <button 
            onClick={() => document.getElementById("openings").scrollIntoView({ behavior: 'smooth' })}
            className="mt-8 bg-rracGold text-rracBlue font-bold py-3 px-8 rounded-lg hover:bg-rracGold/90 transition-colors"
          >
            View Open Positions
          </button>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-rracBlue">Why Work With Us?</h2>
          <p className="text-rracBlack mt-4 max-w-2xl mx-auto">
            At RRAC Healthcare, we believe our employees are our greatest asset. 
            We foster an environment where talent is recognized and rewarded.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-rracGold">
            <div className="w-16 h-16 mx-auto bg-rracGold/20 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">💼</span>
            </div>
            <h3 className="text-xl font-bold text-rracBlue mb-4">Competitive Salary & Incentives</h3>
            <p className="text-rracBlack">
              We offer industry-competitive compensation packages with performance-based bonuses and incentives.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-rracRed">
            <div className="w-16 h-16 mx-auto bg-rracRed/20 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">📈</span>
            </div>
            <h3 className="text-xl font-bold text-rracBlue mb-4">Career Growth Opportunities</h3>
            <p className="text-rracBlack">
              With a clear career progression path, we help you grow professionally through training and development programs.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-rracBlue">
            <div className="w-16 h-16 mx-auto bg-rracBlue/20 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-xl font-bold text-rracBlue mb-4">Supportive & Inclusive Culture</h3>
            <p className="text-rracBlack">
              We celebrate diversity and maintain an inclusive work environment where everyone's voice is heard.
            </p>
          </div>
        </div>
      </section>

      {/* Employee Benefits */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-rracBlue">Employee Benefits</h2>
            <p className="text-rracBlack mt-4 max-w-2xl mx-auto">
              We take care of our team with a comprehensive benefits package designed to support your wellbeing and success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm flex items-start">
                <div className="text-2xl mr-4">{benefit.icon}</div>
                <div>
                  <h3 className="font-semibold text-rracBlue">{benefit.title}</h3>
                  <p className="text-rracBlack text-sm mt-1">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section id="openings" className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-rracBlue">Current Openings</h2>
          <p className="text-rracBlack mt-4 max-w-2xl mx-auto">
            Explore opportunities to join our team and contribute to our mission of making healthcare accessible to all.
          </p>
        </div>

        {/* Department Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button 
            className={`px-4 py-2 rounded-full ${activeTab === "all" ? "bg-rracBlue text-white" : "bg-gray-200 text-rracBlack"}`}
            onClick={() => setActiveTab("all")}
          >
            All Departments
          </button>
          <button 
            className={`px-4 py-2 rounded-full ${activeTab === "sales" ? "bg-rracBlue text-white" : "bg-gray-200 text-rracBlack"}`}
            onClick={() => setActiveTab("sales")}
          >
            Sales
          </button>
          <button 
            className={`px-4 py-2 rounded-full ${activeTab === "quality" ? "bg-rracBlue text-white" : "bg-gray-200 text-rracBlack"}`}
            onClick={() => setActiveTab("quality")}
          >
            Quality Assurance
          </button>
          <button 
            className={`px-4 py-2 rounded-full ${activeTab === "research" ? "bg-rracBlue text-white" : "bg-gray-200 text-rracBlack"}`}
            onClick={() => setActiveTab("research")}
          >
            Research & Development
          </button>
          <button 
            className={`px-4 py-2 rounded-full ${activeTab === "regulatory" ? "bg-rracBlue text-white" : "bg-gray-200 text-rracBlack"}`}
            onClick={() => setActiveTab("regulatory")}
          >
            Regulatory Affairs
          </button>
        </div>

        {/* Job Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPositions.map((position) => (
            <div key={position.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-rracBlue">{position.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="bg-blue-100 text-rracBlue text-xs px-3 py-1 rounded-full">{position.department}</span>
                    <span className="bg-gray-100 text-rracBlack text-xs px-3 py-1 rounded-full">{position.location}</span>
                    <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">{position.type}</span>
                  </div>
                </div>
                <span className="bg-rracGold/20 text-rracGold text-xs px-3 py-1 rounded-full">{position.experience}</span>
              </div>
              
              <p className="mt-4 text-rracBlack">{position.description}</p>
              
              <div className="mt-4">
                <h4 className="font-semibold text-rracBlue">Requirements:</h4>
                <ul className="mt-2 text-sm text-rracBlack list-disc list-inside space-y-1">
                  {position.requirements.slice(0, 2).map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                  {position.requirements.length > 2 && (
                    <li>+{position.requirements.length - 2} more requirements</li>
                  )}
                </ul>
              </div>
              
              <button 
                onClick={() => handleApplyClick(position)}
                className="mt-6 bg-rracBlue text-white px-6 py-2 rounded-md hover:bg-rracRed transition-colors"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {filteredPositions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-rracBlack">No positions available in this department at the moment.</p>
            <p className="text-rracBlack mt-2">Please check back later or explore other departments.</p>
          </div>
        )}
      </section>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6 max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold text-rracBlue mb-4">Apply for {selectedPosition.title}</h3>
            
            <form onSubmit={handleApplicationSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-rracBlack mb-1">Full Name *</label>
                  <input type="text" required className="w-full p-2 border border-gray-300 rounded" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-rracBlack mb-1">Email Address *</label>
                  <input type="email" required className="w-full p-2 border border-gray-300 rounded" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-rracBlack mb-1">Phone Number *</label>
                  <input type="tel" required className="w-full p-2 border border-gray-300 rounded" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-rracBlack mb-1">Upload Resume (PDF) *</label>
                  <input type="file" accept=".pdf" required className="w-full p-2 border border-gray-300 rounded" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-rracBlack mb-1">Cover Letter</label>
                  <textarea className="w-full p-2 border border-gray-300 rounded" rows="4"></textarea>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-4">
                <button 
                  type="button" 
                  onClick={() => setShowApplicationForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-rracBlack"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-rracBlue text-white rounded hover:bg-rracRed transition-colors"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Closing CTA */}
      <section className="bg-rracRed text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-xl mb-6">
            Send your resume to <span className="font-semibold">careers@rrachealthcare.com</span> or
            click Apply Now on the openings above.
          </p>
          <p className="max-w-2xl mx-auto">
            Don't see a position that matches your skills? Send us your resume anyway—we're always looking for talented individuals to join our team.
          </p>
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
};

export default CareersPage;