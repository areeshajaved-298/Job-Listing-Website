import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-64 bg-[#f8f9f4]">
      <div className="relative">

        <div className="h-14 w-14 rounded-full border-4 border-[#e5e7eb]"></div>

        <div className="absolute top-0 left-0 h-14 w-14 rounded-full border-4 border-t-[#808000] border-r-[#808000] border-b-transparent border-l-transparent animate-spin"></div>

      </div>
    </div>
  );
};

export default LoadingSpinner;