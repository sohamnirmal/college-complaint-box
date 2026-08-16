import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const DEPARTMENTS = ['BCA', 'BCS', 'MCA', 'MCS', 'BSc IT', 'MSc IT'];
const SECURITY_QUESTIONS = [
  "What is your favorite color?",
  "What is your pet's name?",
  "What city were you born in?",
  "What is your mother's maiden name?",
  "What was the name of your first school?"
];

const Register = () => {
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState(SECURITY_QUESTIONS[0]);
  const [securityAnswer, setSecurityAnswer] = useState('');
  // Student fields
  const [studentId, setStudentId] = useState('');
  const [batch, setBatch] = useState(DEPARTMENTS[0]);
  // HOD fields
  const [phoneNumber, setPhoneNumber] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);

  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Map frontend fields to backend's expected shape
      const payload = {
        role,
        name,
        password,
        securityQuestion,
        securityAnswer,
        uniqueId: role === 'student' ? studentId : phoneNumber,
        department: role === 'student' ? batch : department,
      };
      const { data } = await api.post('/auth/register', payload);
      login({ ...data.user, token: data.token });
      navigate(role === 'student' ? '/student/dashboard' : '/hod/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-lg shadow-md border-t-4 border-navy w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-center text-navy mb-6">Register</h2>
        
        <div className="flex mb-6 border border-gray-200 rounded overflow-hidden">
          <button 
            className={`flex-1 py-2 font-medium ${role === 'student' ? 'bg-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            onClick={() => setRole('student')}
            type="button"
          >Student</button>
          <button 
            className={`flex-1 py-2 font-medium ${role === 'hod' ? 'bg-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            onClick={() => setRole('hod')}
            type="button"
          >HOD</button>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1 text-sm font-medium">Name</label>
            <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>

          {role === 'student' ? (
            <>
              <div className="mb-4">
                <label className="block text-gray-700 mb-1 text-sm font-medium">Student ID</label>
                <input required type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-1 text-sm font-medium">Class/Batch</label>
                <select value={batch} onChange={(e) => setBatch(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500">
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-gray-700 mb-1 text-sm font-medium">Phone Number</label>
                <input required type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="At least 10 digits" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-1 text-sm font-medium">Department</label>
                <select value={department} onChange={(e) => setDepartment(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500">
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </>
          )}

          <div className="mb-4">
            <label className="block text-gray-700 mb-1 text-sm font-medium">Password (Alphanumeric)</label>
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-1 text-sm font-medium">Security Question</label>
            <select value={securityQuestion} onChange={(e) => setSecurityQuestion(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500">
              {SECURITY_QUESTIONS.map(q => <option key={q} value={q}>{q}</option>)}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-1 text-sm font-medium">Security Answer</label>
            <input required type="text" value={securityAnswer} onChange={(e) => setSecurityAnswer(e.target.value)} className="w-full p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>

          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition-colors mb-4">
            Register
          </button>
          
          <div className="text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
