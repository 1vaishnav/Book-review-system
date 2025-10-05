import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Layout = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-slate-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-xl font-bold text-white hover:text-blue-300 transition-colors">
              BookHub
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
                Home
              </Link>
              
              {isAuthenticated() ? (
                <>
                  <Link to="/add-book" className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
                    Add Book
                  </Link>
                  <Link to="/profile" className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
                    Profile
                  </Link>
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-300 text-sm">Welcome, {user?.name}</span>
                    <button 
                      onClick={handleLogout} 
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
                    Login
                  </Link>
                  <Link to="/signup" className="text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {children}
      </main>
      
      <footer className="bg-slate-700 text-white text-center py-4 mt-auto">
        <p>&copy; 2024 BookHub. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
