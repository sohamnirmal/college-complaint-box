import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-50 flex-grow">
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy mb-4">College Complaint Box</h1>
        <p className="text-xl text-gray-600">Voice your concerns. Get heard. Improve your campus experience.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        <div className="bg-white p-8 rounded-lg shadow border-t-4 border-navy flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mb-4">
            👨‍🎓
          </div>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">I'm a Student</h2>
          <p className="text-gray-600 mb-6 flex-grow">
            Raise complaints, track status, and communicate directly with your department heads anonymously if needed.
          </p>
          <Link to="/login" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded shadow transition-colors w-full">
            Login as Student
          </Link>
        </div>

        <div className="bg-white p-8 rounded-lg shadow border-t-4 border-navy flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-navy-light text-white rounded-full flex items-center justify-center text-3xl mb-4">
            👨‍🏫
          </div>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">I'm an HOD</h2>
          <p className="text-gray-600 mb-6 flex-grow">
            View student complaints, address issues in your department, and provide public or private replies.
          </p>
          <Link to="/login" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded shadow transition-colors w-full">
            Login as HOD
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
