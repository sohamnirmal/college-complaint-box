import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-navy text-white shadow-md p-4 flex flex-wrap justify-between items-center border-b border-navy">
      <Link to="/" className="text-xl font-bold">
        🎓 Complaint Box
      </Link>
      
      <div className="flex gap-4 items-center">
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="hover:text-blue-200">Login</Link>
            <Link to="/register" className="hover:text-blue-200">Register</Link>
          </>
        ) : (
          <>
            {user?.role === 'student' && (
              <>
                <Link to="/student/dashboard" className="hover:text-blue-200">Dashboard</Link>
                <Link to="/student/my-replies" className="hover:text-blue-200">My Replies</Link>
              </>
            )}
            {user?.role === 'hod' && (
              <Link to="/hod/dashboard" className="hover:text-blue-200">Dashboard</Link>
            )}
            <button 
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow transition-colors"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
