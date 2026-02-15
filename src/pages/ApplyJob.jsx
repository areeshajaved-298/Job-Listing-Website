import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    address: '',
    resume: null,
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'resume' && files) {
      const file = files[0];

      if (file.type !== 'application/pdf') {
        setMessage('Only PDF files are allowed for resume.');
        setFormData({ ...formData, resume: null });
        return;
      }
      setMessage('');
      setFormData({ ...formData, resume: file });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, education, address, resume } = formData;
    if (!name || !email || !phone || !education || !address || !resume) {
      setMessage('Please fill all fields and upload a PDF resume.');
      return;
    }

    const applications = JSON.parse(localStorage.getItem('applications')) || [];
    applications.push({ ...formData, jobId: id });
    localStorage.setItem('applications', JSON.stringify(applications));

    setMessage('Application submitted successfully!');
    setTimeout(() => navigate('/my-applications'), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9f4] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-[#1f2937] mb-6 text-center">Apply for Job</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />
          <input
            type="text"
            name="education"
            placeholder="Education"
            value={formData.education}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />
          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />
          <input
            type="file"
            name="resume"
            accept="application/pdf"
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#808000] transition"
            required
          />

          <button
            type="submit"
            className="w-full bg-[#808000] hover:bg-[#5f6f00] text-white font-medium py-3 rounded-lg transition"
          >
            Submit Application
          </button>
        </form>

        {message && <p className="mt-4 text-red-600">{message}</p>}
      </div>
    </div>
  );
};

export default ApplyJob;