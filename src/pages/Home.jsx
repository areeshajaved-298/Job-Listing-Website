import React, { useState, useEffect } from 'react';
import JobCard from '../Components/JobCard';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isLoggedIn } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://remotive.com/api/remote-jobs')
      .then((res) => res.json())
      .then((data) => {
        const jobsWithPlaceholders = data.jobs.slice(0, 50).map((job) => ({
          ...job,
          company_logo: `https://via.placeholder.com/150x100/cccccc/000000?text=${encodeURIComponent(job.company_name || 'Company')}`,
        }));
        setJobs(jobsWithPlaceholders);
        setFilteredJobs(jobsWithPlaceholders);
        setLoading(false);
      })
      .catch(() => {
        const mockJobs = [
          { id: 1, title: 'Software Engineer', company_name: 'Google', location: 'Remote', tags: ['IT'], company_logo: '' },
          { id: 2, title: 'Marketing Manager', company_name: 'Apple', location: 'Remote', tags: ['Marketing'], company_logo: '' },
          { id: 3, title: 'UI Designer', company_name: 'Adobe', location: 'Remote', tags: ['Design'], company_logo: '' },
        ];
        setJobs(mockJobs);
        setFilteredJobs(mockJobs);
        setLoading(false);
      });
  }, []);

  const handleSearch = (query) => {
    setFilteredJobs(jobs.filter((job) => job.title.toLowerCase().includes(query.toLowerCase())));
  };

  const handleFilter = (category) => {
    if (category === 'All') return setFilteredJobs(jobs);
    const filtered = jobs.filter((job) =>
      job.tags?.some((tag) => tag.toLowerCase().includes(category.toLowerCase())) ||
      job.title.toLowerCase().includes(category.toLowerCase())
    );
    setFilteredJobs(filtered);
  };

  return (
    <div className="min-h-screen bg-[#f8f9f4]">

      <div className="bg-linear-to-r from-[#f8f9f4] to-[#e5e7eb] rounded-2xl shadow-lg p-12 text-center mb-10 mx-4 md:mx-10">
        <h1 className="text-5xl md:text-6xl font-bold text-[#1f2937] mb-4">
          Find Your <span className="bg-[#808000]/70 px-3 py-1 rounded">Dream Job</span>
        </h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Explore thousands of remote job opportunities with top companies
        </p>

        {isLoggedIn && (
          <p className="mt-6 text-sm text-[#5f6f00] font-medium">
            Logged in! Check <a href="/my-applications" className="underline">My Applications</a>
          </p>
        )}
      </div>

      <div className="px-4 md:px-10">
        <SearchBar onSearch={handleSearch} onFilter={handleFilter} />
      </div>

      <div className="px-4 md:px-10 pb-12">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;