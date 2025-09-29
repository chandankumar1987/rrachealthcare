// RRACLogo.jsx - SVG Logo Component
const RRACLogo = ({ width = 120, height = 60, className = "" }) => {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 120 60" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background Orbit Curves */}
      <path 
        d="M20 30C20 18.9543 28.9543 10 40 10C51.0457 10 60 18.9543 60 30C60 41.0457 51.0457 50 40 50C28.9543 50 20 41.0457 20 30Z" 
        stroke="#1E3A8A" 
        strokeWidth="3"
      />
      <path 
        d="M60 30C60 18.9543 68.9543 10 80 10C91.0457 10 100 18.9543 100 30C100 41.0457 91.0457 50 80 50C68.9543 50 60 41.0457 60 30Z" 
        stroke="#E53935" 
        strokeWidth="3"
      />
      
      {/* RRAC Text */}
      <text x="20" y="35" fill="#212121" fontSize="20" fontWeight="bold" fontFamily="Arial, sans-serif">
        RRAC
      </text>
      
      {/* Healthcare Text */}
      <text x="60" y="35" fill="#212121" fontSize="10" fontWeight="normal" fontFamily="Arial, sans-serif">
        Healthcare
      </text>
      
      {/* Pvt. Ltd. Text */}
      <text x="60" y="48" fill="#212121" fontSize="8" fontWeight="normal" fontFamily="Arial, sans-serif">
        Pvt. Ltd.
      </text>
      
      {/* Orange Dot */}
      <circle cx="105" cy="15" r="5" fill="#F59E0B" />
    </svg>
  );
};

export default RRACLogo;