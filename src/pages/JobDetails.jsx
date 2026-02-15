import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    fetch('https://remotive.com/api/remote-jobs')
      .then((response) => response.json())
      .then((data) => {
        const foundJob = data.jobs.find((j) => j.id === parseInt(id));
        setJob(foundJob);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching job details:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!job) return <div className="text-center text-gray-600 mt-20">Job not found</div>;

  return (
    <div className="container mx-auto p-6 md:p-10">
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 space-y-6">

        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 shrink-0 bg-[#e5e7eb] rounded-full flex items-center justify-center text-gray-500 text-lg font-semibold">
            {job.company_name?.[0] || 'C'}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[#1f2937]">{job.title}</h1>
            <p className="text-gray-700 font-medium">{job.company_name}</p>
            <p className="text-gray-500">{job.location || 'Remote'}</p>
          </div>
        </div>

        <div className="prose max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: job.description }} />

        {isLoggedIn ? (
          <Link
            to={`/apply/${job.id}`}
            className="inline-block bg-[#808000] hover:bg-[#5f6f00] text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Apply Now
          </Link>
        ) : (
          <Link
            to="/login"
            state={{ redirectTo: `/apply/${job.id}` }}
            className="inline-block bg-[#808000] hover:bg-[#5f6f00] text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Apply Now
          </Link>
        )}
      </div>
    </div>
  );
};

export default JobDetails;