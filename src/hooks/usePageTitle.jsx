import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const usePageTitle = () => {
  const location = useLocation();

  useEffect(() => {
    const metadata = {
      "/": {
        title: "RRAC Healthcare | Pharmaceutical & Healthcare Solutions",
        description: "RRAC Healthcare is a leading pharmaceutical company providing high-quality healthcare products and innovative medical solutions.",
        keywords: "pharmaceutical company, healthcare solutions, medical products, RRAC Healthcare, medicine manufacturing",
      },
      "/home": {
        title: "RRAC Healthcare | Pharmaceutical & Healthcare Solutions",
        description: "RRAC Healthcare offers a wide range of pharmaceutical products and healthcare solutions for better patient outcomes.",
        keywords: "pharmaceutical products, healthcare solutions, medical innovations, RRAC Healthcare",
      },
      "/login": {
        title: "Login - RRAC Healthcare",
        description: "Log in to your RRAC Healthcare account to access our pharmaceutical resources and healthcare solutions.",
        keywords: "RRAC Healthcare login, pharmaceutical portal, healthcare dashboard",
      },
      "/dashboard": {
        title: "Dashboard - RRAC Healthcare",
        description: "Access your RRAC Healthcare dashboard to manage products, track orders, and explore healthcare solutions.",
        keywords: "RRAC Healthcare dashboard, pharmaceutical management, healthcare analytics",
      },
      "/register": {
        title: "Register - RRAC Healthcare",
        description: "Sign up for RRAC Healthcare to access our pharmaceutical products and healthcare resources.",
        keywords: "RRAC Healthcare registration, pharmaceutical account, healthcare signup",
      },
      "/blog": {
        title: "Blog - RRAC Healthcare",
        description: "Read our latest blogs on pharmaceutical innovations, healthcare trends, and medical advancements.",
        keywords: "pharmaceutical blogs, healthcare articles, medical trends, RRAC Healthcare insights",
      },
      "/privacy-policy": {
        title: "Privacy Policy - RRAC Healthcare",
        description: "Read RRAC Healthcare's privacy policy to understand how we handle your data and ensure security.",
        keywords: "RRAC Healthcare privacy policy, data protection, pharmaceutical data security",
      },
      "/terms": {
        title: "Terms & Conditions - RRAC Healthcare",
        description: "Review the terms and conditions for using RRAC Healthcare's pharmaceutical services and products.",
        keywords: "RRAC Healthcare terms, user agreement, pharmaceutical service policies",
      },
      "/pricing": {
        title: "RRAC Healthcare Pricing | Pharmaceutical Products & Healthcare Solutions",
        description: "Explore RRAC Healthcare's product pricing and healthcare solution packages. Find the right pharmaceutical products for your needs.",
        keywords: "pharmaceutical pricing, healthcare solutions cost, RRAC Healthcare products, medicine pricing, healthcare packages",
      },
      "/products": {
        title: "Products - RRAC Healthcare",
        description: "Discover RRAC Healthcare's range of pharmaceutical products and healthcare solutions.",
        keywords: "pharmaceutical products, healthcare solutions, medicines, RRAC Healthcare products",
      },
      "/about": {
        title: "About Us - RRAC Healthcare",
        description: "Learn about RRAC Healthcare's mission, values, and commitment to quality pharmaceutical solutions.",
        keywords: "about RRAC Healthcare, pharmaceutical company history, healthcare mission",
      },
      "/contact": {
        title: "Contact Us - RRAC Healthcare",
        description: "Get in touch with RRAC Healthcare for inquiries about our pharmaceutical products and healthcare services.",
        keywords: "contact RRAC Healthcare, pharmaceutical support, healthcare customer service",
      },
      "/corporate-media": {
        title: "Corporate Media - RRAC Healthcare",
        description: "Access RRAC Healthcare's press releases, media kit, and corporate responsibility initiatives.",
        keywords: "RRAC Healthcare news, pharmaceutical press releases, corporate responsibility",
      },
    };

    const currentPage = metadata[location.pathname] || {
      title: "RRAC Healthcare",
      description: "RRAC Healthcare is a leading pharmaceutical company providing quality healthcare solutions.",
      keywords: "pharmaceutical company, healthcare solutions, RRAC Healthcare",
    };

    // Set the document title dynamically
    document.title = currentPage.title;

    // Update meta description
    const metaDescription = document.querySelector("meta[name='description']");
    if (metaDescription) {
      metaDescription.setAttribute("content", currentPage.description);
    } else {
      const newMeta = document.createElement("meta");
      newMeta.name = "description";
      newMeta.content = currentPage.description;
      document.head.appendChild(newMeta);
    }

    // Update meta keywords
    const metaKeywords = document.querySelector("meta[name='keywords']");
    if (metaKeywords) {
      metaKeywords.setAttribute("content", currentPage.keywords);
    } else {
      const newKeywordsMeta = document.createElement("meta");
      newKeywordsMeta.name = "keywords";
      newKeywordsMeta.content = currentPage.keywords;
      document.head.appendChild(newKeywordsMeta);
    }

    // Update og:title and og:description for social media
    const ogTitle = document.querySelector("meta[property='og:title']");
    if (ogTitle) {
      ogTitle.setAttribute("content", currentPage.title);
    }
    
    const ogDescription = document.querySelector("meta[property='og:description']");
    if (ogDescription) {
      ogDescription.setAttribute("content", currentPage.description);
    }
  }, [location]);

  return null;
};

export default usePageTitle;