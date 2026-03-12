import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  HeartPulse, Calendar, LayoutDashboard, LogOut, 
  Menu, X, User, ChevronDown, Stethoscope
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navLink = (to, label, icon) => (
    <Link
      to={to}
      onClick={() => setMenuOpen(false)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150
        ${isActive(to) 
          ? 'bg-sage-100 text-sage-700' 
          : 'text-sage-600 hover:bg-sage-50 hover:text-sage-700'
        }`}
    >
      {icon}
      {label}
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-sage-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 font-display font-semibold text-sage-800 text-lg">
            <div className="w-9 h-9 bg-sage-600 rounded-xl flex items-center justify-center shadow-md">
              <HeartPulse className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span>MediBook</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLink('/doctors', 'Find Doctors', <Stethoscope className="w-4 h-4" />)}
            {user && navLink('/appointments', 'My Appointments', <Calendar className="w-4 h-4" />)}
            {isAdmin && navLink('/admin', 'Dashboard', <LayoutDashboard className="w-4 h-4" />)}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl border border-sage-200 hover:border-sage-300 hover:bg-sage-50 transition-all text-sm font-medium text-sage-700"
                >
                  <div className="w-6 h-6 rounded-full bg-sage-600 flex items-center justify-center text-white text-xs font-semibold">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-24 truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-sage-400" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-sage-100 py-1 animate-fade-in"
                    onMouseLeave={() => setDropdownOpen(false)}>
                    <div className="px-4 py-2.5 border-b border-sage-50">
                      <p className="text-xs text-sage-400 font-medium">Signed in as</p>
                      <p className="text-sm font-semibold text-sage-800 truncate">{user.name}</p>
                      <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full ${isAdmin ? 'bg-amber-100 text-amber-700' : 'bg-sage-100 text-sage-600'}`}>
                        {user.role}
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-sage-600 hover:text-sage-800 transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="px-4 py-2 text-sm font-semibold bg-sage-600 text-white rounded-xl hover:bg-sage-700 transition-all shadow-sm hover:shadow-md">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2 rounded-lg text-sage-600 hover:bg-sage-50" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-sage-100 bg-white px-4 pt-3 pb-4 space-y-1 animate-fade-in">
          {navLink('/doctors', 'Find Doctors', <Stethoscope className="w-4 h-4" />)}
          {user && navLink('/appointments', 'My Appointments', <Calendar className="w-4 h-4" />)}
          {isAdmin && navLink('/admin', 'Dashboard', <LayoutDashboard className="w-4 h-4" />)}
          <div className="pt-3 border-t border-sage-100 mt-3">
            {user ? (
              <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-medium text-sage-600 hover:bg-sage-50 rounded-lg">Sign In</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="block mt-1 px-4 py-2 text-sm font-semibold text-center bg-sage-600 text-white rounded-xl">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
