import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="flex gap-4">
        <Link to="/students" className="hover:underline">Students</Link>
        <Link to="/summary" className="hover:underline">Summary</Link>
      </div>
      <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
