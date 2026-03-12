import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getDepartments } from '../services/api';
import { 
  HeartPulse, Search, Shield, Clock, Star, 
  ArrowRight, Activity, Brain, Bone, Eye, Baby, Stethoscope
} from 'lucide-react';

const iconMap = {
  heart: HeartPulse,
  brain: Brain,
  bone: Bone,
  shield: Shield,
  baby: Baby,
  eye: Eye,
  activity: Activity,
  stethoscope: Stethoscope,
};

const stats = [
  { value: '50+', label: 'Specialist Doctors' },
  { value: '8', label: 'Departments' },
  { value: '10k+', label: 'Happy Patients' },
  { value: '24/7', label: 'Support' },
];

const Home = () => {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getDepartments().then(res => setDepartments(res.data.departments)).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/doctors?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-gradient text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-sage-400 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-28">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              Rated #1 Hospital Booking Platform
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Your Health,<br />
              <span className="text-cream-400">Our Priority</span>
            </h1>
            <p className="text-sage-200 text-lg leading-relaxed mb-8 max-w-xl">
              Book appointments with top specialists in minutes. Access world-class healthcare from the comfort of your home.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex gap-2 bg-white/10 backdrop-blur p-2 rounded-2xl border border-white/20 max-w-lg">
              <div className="flex-1 flex items-center gap-2 pl-3">
                <Search className="w-5 h-5 text-sage-300" />
                <input
                  type="text"
                  placeholder="Search doctors, specialties..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full bg-transparent text-white placeholder-sage-300 text-sm focus:outline-none"
                />
              </div>
              <button type="submit" className="px-6 py-2.5 bg-cream-400 text-sage-900 rounded-xl font-semibold text-sm hover:bg-cream-300 transition-colors">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Stats */}
        <div className="relative border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-3xl font-bold text-cream-400">{s.value}</div>
                  <div className="text-sage-300 text-sm mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sage-500 text-sm font-medium uppercase tracking-wider mb-2">Our Specialties</p>
            <h2 className="font-display text-3xl font-bold text-sage-900">Browse Departments</h2>
          </div>
          <Link to="/doctors" className="flex items-center gap-1.5 text-sage-600 font-medium text-sm hover:text-sage-800 transition-colors">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {departments.map((dept, i) => {
            const Icon = iconMap[dept.icon] || Stethoscope;
            const colors = [
              'bg-emerald-50 text-emerald-600 border-emerald-100',
              'bg-blue-50 text-blue-600 border-blue-100',
              'bg-purple-50 text-purple-600 border-purple-100',
              'bg-amber-50 text-amber-600 border-amber-100',
              'bg-rose-50 text-rose-600 border-rose-100',
              'bg-cyan-50 text-cyan-600 border-cyan-100',
              'bg-orange-50 text-orange-600 border-orange-100',
              'bg-teal-50 text-teal-600 border-teal-100',
            ];
            const colorClass = colors[i % colors.length];

            return (
              <Link
                key={dept.id}
                to={`/doctors?department_id=${dept.id}`}
                className="group card-hover bg-white rounded-2xl border border-sage-100 p-5 text-center"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110 ${colorClass}`}>
                  <Icon className="w-7 h-7" strokeWidth={1.8} />
                </div>
                <div className="font-semibold text-sage-800 text-sm mb-1">{dept.name}</div>
                <div className="text-xs text-sage-400">{dept.doctor_count} doctors</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sage-500 text-sm font-medium uppercase tracking-wider mb-2">Why Choose Us</p>
            <h2 className="font-display text-3xl font-bold text-sage-900">Healthcare Made Simple</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="w-7 h-7" />,
                title: 'Find Specialists',
                desc: 'Browse through our extensive network of certified specialists across all medical fields.',
                color: 'bg-blue-50 text-blue-600'
              },
              {
                icon: <Clock className="w-7 h-7" />,
                title: 'Instant Booking',
                desc: 'See real-time availability and book your preferred time slot in seconds.',
                color: 'bg-emerald-50 text-emerald-600'
              },
              {
                icon: <Shield className="w-7 h-7" />,
                title: 'Secure & Private',
                desc: 'Your health data is encrypted and protected with enterprise-grade security.',
                color: 'bg-violet-50 text-violet-600'
              }
            ].map(feature => (
              <div key={feature.title} className="flex flex-col items-start p-6 rounded-2xl bg-sage-50 card-hover">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-sage-800 text-lg mb-2">{feature.title}</h3>
                <p className="text-sage-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="hero-gradient rounded-3xl p-10 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-sage-200 mb-8 max-w-md mx-auto">Join thousands of patients who trust MediBook for their healthcare appointments.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-8 py-3.5 bg-cream-400 text-sage-900 rounded-2xl font-semibold hover:bg-cream-300 transition-all hover:shadow-lg">
              Book Your First Appointment
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sage-100 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sage-700 font-display font-semibold">
            <div className="w-7 h-7 bg-sage-600 rounded-lg flex items-center justify-center">
              <HeartPulse className="w-4 h-4 text-white" />
            </div>
            MediBook
          </div>
          <p className="text-sage-400 text-sm">© 2025 MediBook. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
