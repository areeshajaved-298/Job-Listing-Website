import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#f8f9f4] py-12 mt-16 border-t border-gray-200">
      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div>
            <h3 className="text-lg font-bold text-[#1f2937] mb-4">
              JobPortal
            </h3>
            <p className="text-gray-500 leading-relaxed">
              Find your dream job with us. Explore thousands of opportunities worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-md font-semibold text-[#1f2937] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-500 hover:text-[#808000] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/my-applications" className="text-gray-500 hover:text-[#808000] transition">
                  My Applications
                </a>
              </li>
              <li>
                <a href="/login" className="text-gray-500 hover:text-[#808000] transition">
                  Login
                </a>
              </li>
              <li>
                <a href="/signup" className="text-gray-500 hover:text-[#808000] transition">
                  Signup
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-md font-semibold text-[#1f2937] mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-500 hover:text-[#808000] transition">
                  IT
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-500 hover:text-[#808000] transition">
                  Marketing
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-500 hover:text-[#808000] transition">
                  Design
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-500 hover:text-[#808000] transition">
                  Remote
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-md font-semibold text-[#1f2937] mb-4">
              Contact
            </h4>
            <p className="text-gray-500">Email: info@jobportal.com</p>
            <p className="text-gray-500 mt-2">Phone: +1 (123) 456-7890</p>
          </div>

        </div>

        <div className="border-t border-gray-300 mt-10 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2026 JobPortal. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;