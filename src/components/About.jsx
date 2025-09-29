import { Link } from "react-router-dom";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-100 rounded-full -translate-y-36 translate-x-36 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-100 rounded-full translate-y-48 -translate-x-48 opacity-40"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-lg mb-2 block">
            WHO WE ARE
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-blue-600">RRAC Healthcare</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-red-600 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left content */}
          <div className="lg:w-1/2">
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
                Leading the Future of{" "}
                <span className="text-blue-600">Healthcare Innovation</span>
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With over 25 years of experience in the pharmaceutical industry,
                RRAC Healthcare has established itself as a trusted partner in
                providing high-quality, affordable healthcare solutions to
                millions of people worldwide.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our commitment goes beyond manufacturing — we focus on
                innovation, research, and sustainability to improve global
                health outcomes. We continuously expand our portfolio to meet
                the evolving needs of patients and healthcare professionals.
              </p>

              {/* Achievements */}
              <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
                <li>25+ Years of industry expertise</li>
                <li>100+ Product formulations across therapeutic areas</li>
                <li>Export presence in 20+ countries</li>
                <li>WHO-GMP and ISO certified facilities</li>
              </ul>

              {/* Read More link */}
              <Link
                to="/about"
                className="inline-block text-blue-600 font-medium hover:underline"
              >
                Read More →
              </Link>
            </div>

            {/* Feature cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600 hover:shadow-lg transition-shadow">
                <div className="text-blue-600 text-2xl mb-3">🏭</div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  WHO-GMP Certified
                </h4>
                <p className="text-sm text-gray-600">
                  Our facilities meet international manufacturing standards.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-600 hover:shadow-lg transition-shadow">
                <div className="text-red-600 text-2xl mb-3">✓</div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Quality Assurance
                </h4>
                <p className="text-sm text-gray-600">
                  Rigorous testing ensures the highest quality products.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-600 hover:shadow-lg transition-shadow">
                <div className="text-green-600 text-2xl mb-3">💊</div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Affordable Healthcare
                </h4>
                <p className="text-sm text-gray-600">
                  Making quality healthcare accessible to everyone.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-600 hover:shadow-lg transition-shadow">
                <div className="text-purple-600 text-2xl mb-3">🔬</div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Research & Development
                </h4>
                <p className="text-sm text-gray-600">
                  Continuous innovation for better solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Right content - Mission card */}
          <div className="lg:w-1/2">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-10 rounded-2xl shadow-xl relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full translate-y-16 -translate-x-16"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      ></path>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold">Our Mission</h3>
                </div>
                <p className="text-lg mb-6 leading-relaxed">
                  To improve global health outcomes by providing safe, effective,
                  and affordable pharmaceutical products while maintaining the
                  highest standards of quality and regulatory compliance.
                </p>
                <p className="text-lg leading-relaxed">
                  We are committed to making healthcare accessible to all,
                  regardless of economic status or geographic location.
                </p>

                <div className="mt-8 pt-6 border-t border-white border-opacity-20">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                          ></path>
                        </svg>
                      </div>
                    </div>
                    <p className="font-medium">Global reach with local impact</p>
                  </div>
                </div>

                {/* Vision section */}
                <div className="mt-8 pt-6 border-t border-white border-opacity-20">
                  <h4 className="text-xl font-semibold mb-3">Our Vision</h4>
                  <p className="text-lg leading-relaxed">
                    To be recognized as a leading global healthcare company
                    committed to innovation, excellence, and delivering value to
                    patients, doctors, and partners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </section>
  );
};

export default About;
