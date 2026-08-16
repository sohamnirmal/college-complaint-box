import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ uniqueId: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', formData);
      login({ ...data.user, token: data.token });
      if (data.user.role === 'student') {
        navigate('/student/dashboard');
      } else {
        navigate('/hod/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-lg shadow-md border-t-4 border-navy w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-center text-navy mb-6">Login</h2>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1 text-sm font-medium">Student ID or Phone Number</label>
            <input 
              required 
              name="uniqueId" 
              type="text" 
              className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" 
              onChange={handleChange} 
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-1 text-sm font-medium">Password</label>
            <input 
              required 
              name="password" 
              type="password" 
              className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" 
              onChange={handleChange} 
            />
          </div>

          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition-colors mb-4">
            Login
          </button>
          
          <div className="flex justify-between items-center text-sm text-gray-600">
            <Link to="/forgot-password" className="text-blue-600 hover:underline">Forgot Password?</Link>
            <span>Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Register</Link></span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
