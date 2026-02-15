import React, { useState, useEffect } from 'react';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const storedApplications = JSON.parse(localStorage.getItem('applications')) || [];
    setApplications(storedApplications);
  }, []);

  const handleDelete = (index) => {
    if (!window.confirm('Are you sure you want to delete this application?')) return;

    const updatedApps = [...applications];
    updatedApps.splice(index, 1);

    localStorage.setItem('applications', JSON.stringify(updatedApps));
    setApplications(updatedApps);
  };

  return (
    <div className="min-h-screen bg-[#f8f9f4] p-6 md:p-10">
      <h1 className="text-3xl font-bold text-[#1f2937] mb-8 text-center">My Applications</h1>

      {applications.length === 0 ? (
        <p className="text-gray-600 text-center mt-20">You haven't applied for any jobs yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {applications.map((app, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 space-y-2 hover:shadow-xl transition relative"
            >
              <p><strong className="text-[#808000]">Name:</strong> {app.name}</p>
              <p><strong className="text-[#808000]">Email:</strong> {app.email}</p>
              <p><strong className="text-[#808000]">Phone:</strong> {app.phone}</p>
              <p><strong className="text-[#808000]">Education:</strong> {app.education}</p>
              <p><strong className="text-[#808000]">Address:</strong> {app.address}</p>
              <p>
                <strong className="text-[#808000]">Resume:</strong>{' '}
                {app.resume ? app.resume.name : 'No resume uploaded'}
              </p>
              <p><strong className="text-[#808000]">Job ID:</strong> {app.jobId}</p>

              <button
                onClick={() => handleDelete(index)}
                className="absolute top-4 right-4 text-red-600 font-semibold hover:text-red-800 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;