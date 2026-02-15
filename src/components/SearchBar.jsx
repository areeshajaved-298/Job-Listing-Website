import React from 'react';

const SearchBar = ({ onSearch, onFilter }) => {
  const categories = ['All', 'IT', 'Marketing', 'Design', 'Remote'];

  return (
    <div className="mb-10">

      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search by job title..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#808000] focus:border-[#808000] text-[#1f2937] placeholder-gray-400 transition"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onFilter(cat)}
            className="px-5 py-2 rounded-full border border-[#a3b300] text-[#808000] bg-[#f8f9f4] hover:bg-[#a3b300] hover:text-white transition duration-300 text-sm font-medium"
          >
            {cat}
          </button>
        ))}
      </div>

    </div>
  );
};

export default SearchBar;