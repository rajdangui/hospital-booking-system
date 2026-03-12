import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { HeartPulse, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(form);
      loginUser(res.data.token, res.data.user);
      toast.success(`Welcome back, ${res.data.user.name.split(' ')[0]}!`);
      navigate(res.data.user.role === 'admin' ? '/admin' : '/appointments');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 hero-gradient items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-60 h-60 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-sage-300 blur-3xl" />
        </div>
        <div className="relative text-white text-center max-w-sm">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6 backdrop-blur border border-white/20">
            <HeartPulse className="w-10 h-10 text-white" />
          </div>
          <h2 className="font-display text-4xl font-bold mb-4">MediBook</h2>
          <p className="text-sage-200 leading-relaxed">Connecting patients with the best healthcare specialists, one appointment at a time.</p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-cream-50">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-sage-900 mb-2">Welcome back</h1>
            <p className="text-sage-500">Sign in to manage your appointments</p>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-5 border border-red-100 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-sage-700 mb-1.5">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-sage-400 w-4 h-4" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-sage-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-sage-400" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                  className="w-full pl-10 pr-10 py-3 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sage-400 hover:text-sage-600">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-sage-600 text-white rounded-xl font-semibold hover:bg-sage-700 transition-all shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed text-sm"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4 p-3.5 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-700">
            <strong>Demo Admin:</strong> admin@hospital.com / Admin@123
          </div>

          <p className="mt-6 text-center text-sm text-sage-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-sage-700 font-semibold hover:text-sage-900 transition-colors">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', gender: '', date_of_birth: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const { register } = require('../services/api');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const res = await register(form);
      loginUser(res.data.token, res.data.user);
      toast.success('Account created successfully!');
      navigate('/appointments');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-sage-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <HeartPulse className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-sage-900 mb-1">Create Account</h1>
          <p className="text-sage-500 text-sm">Join MediBook for seamless healthcare</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-sage-100 p-7">
          {error && (
            <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-5 border border-red-100 text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-sage-700 mb-1.5">Full Name *</label>
                <input
                  type="text" required
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full px-4 py-2.5 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                  placeholder="John Doe"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-sage-700 mb-1.5">Email *</label>
                <input
                  type="email" required
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full px-4 py-2.5 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                  placeholder="you@example.com"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-sage-700 mb-1.5">Password *</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'} required
                    value={form.password}
                    onChange={e => setForm({...form, password: e.target.value})}
                    className="w-full px-4 pr-10 py-2.5 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                    placeholder="Min. 6 characters"
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-sage-400">
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm({...form, phone: e.target.value})}
                  className="w-full px-4 py-2.5 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                  placeholder="+1 555 0000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1.5">Gender</label>
                <select
                  value={form.gender}
                  onChange={e => setForm({...form, gender: e.target.value})}
                  className="w-full px-4 py-2.5 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-sage-700 mb-1.5">Date of Birth</label>
                <input
                  type="date"
                  value={form.date_of_birth}
                  onChange={e => setForm({...form, date_of_birth: e.target.value})}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 border border-sage-200 rounded-xl text-sm focus:border-sage-400 transition-colors bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-sage-600 text-white rounded-xl font-semibold hover:bg-sage-700 transition-all shadow-sm hover:shadow-md disabled:opacity-60 mt-2 text-sm"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-sage-500">
          Already have an account?{' '}
          <Link to="/login" className="text-sage-700 font-semibold hover:text-sage-900">Sign in</Link>
        </p>
      </div>
    </div>
  );
};
