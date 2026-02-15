import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <div className="relative bg-[#ffffff] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-xl p-6 m-4 max-w-sm border-l-4 border-[#808000]">

      <div className="w-full h-32 bg-[#f8f9f4] rounded-lg flex items-center justify-center overflow-hidden border border-[#e5e7eb]">
        <div className="text-[#1f2937] text-center font-semibold text-lg tracking-wide">
          {job.company_name || 'Company'}
        </div>
      </div>

      <h3 className="text-xl font-bold mt-4 text-[#1f2937] leading-snug">
        {job.title}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {job.company_name}
      </p>

      <span className="inline-block mt-3 text-xs font-medium px-3 py-1 rounded-full border border-[#a3b300] text-[#808000] bg-[#f8f9f4]">
        {job.location || 'Remote'}
      </span>

      <Link
        to={`/job/${job.id}`}
        className="mt-5 inline-block w-full text-center bg-[#808000] text-white px-4 py-2.5 rounded-lg font-medium transition duration-300 hover:bg-[#5f6f00]"
      >
        View Details
      </Link>

    </div>
  );
};

export default JobCard;