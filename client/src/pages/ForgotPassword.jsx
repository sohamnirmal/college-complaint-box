import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [uniqueId, setUniqueId] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFetchQuestion = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.get(`/auth/security-question/${uniqueId}`);
      setSecurityQuestion(data.securityQuestion);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'User not found');
    }
  };

  const handleVerifyAnswer = (e) => {
    e.preventDefault();
    if (securityAnswer.trim() === '') {
      setError('Please provide an answer.');
      return;
    }
    setError('');
    setStep(3);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      await api.post('/auth/forgot-password', { uniqueId, securityAnswer, newPassword });
      setSuccess('Password reset successfully!');
      setStep(4);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-lg shadow-md border-t-4 border-navy w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-center text-navy mb-6">Forgot Password</h2>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}
        {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-sm">{success}</div>}

        {step === 1 && (
          <form onSubmit={handleFetchQuestion}>
            <div className="mb-6">
              <label className="block text-gray-700 mb-1 text-sm font-medium">Student ID or Phone Number</label>
              <input required type="text" className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" value={uniqueId} onChange={(e) => setUniqueId(e.target.value)} />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors mb-4">
              Next
            </button>
            <div className="text-center text-sm"><Link to="/login" className="text-blue-600 hover:underline">Back to Login</Link></div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyAnswer}>
            <div className="mb-4 p-3 bg-gray-100 rounded text-sm text-gray-800">
              <strong>Question:</strong> {securityQuestion}
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-1 text-sm font-medium">Your Answer</label>
              <input required type="text" className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" value={securityAnswer} onChange={(e) => setSecurityAnswer(e.target.value)} />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors mb-4">
              Verify
            </button>
            <button type="button" onClick={() => setStep(1)} className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded transition-colors">
              Back
            </button>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleResetPassword}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1 text-sm font-medium">New Password</label>
              <input required type="password" className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-1 text-sm font-medium">Confirm Password</label>
              <input required type="password" className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>
            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition-colors">
              Reset Password
            </button>
          </form>
        )}

        {step === 4 && (
          <div className="text-center">
            <Link to="/login" className="inline-block mt-4 bg-navy hover:bg-navy-light text-white font-semibold py-2 px-6 rounded transition-colors">
              Go to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
