import React from 'react';

const LogoHeader: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-6 mb-6">
      {/* Logo Name */}
      <div className="h-20 flex items-center justify-center">
        <img src="/Fodwa name 2 1.png" alt="FODWA" className="h-20 -mt-8" />
      </div>
      
      {/* Logo Icon */}
      <div className="w-20 h-20 flex items-center justify-center">
        <img src="/fodwa 1.png" alt="FODWA Icon" className="w-20 h-20 -mt-6" />
      </div>
    </div>
  );
};

export default LogoHeader;
