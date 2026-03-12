import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getDoctors, getDepartments } from '../services/api';
import { Search, Stethoscope, Clock, DollarSign, Star, ChevronRight, Filter } from 'lucide-react';

const DoctorCard = ({ doctor }) => (
  <Link
    to={`/doctors/${doctor.id}`}
    className="group card-hover bg-white rounded-2xl border border-sage-100 p-6 flex flex-col"
  >
    <div className="flex items-start gap-4 mb-4">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage-100 to-sage-200 flex items-center justify-center flex-shrink-0 font-display font-bold text-sage-600 text-xl group-hover:from-sage-200 group-hover:to-sage-300 transition-all">
        {doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
      </div>
      <div className="min-w-0">
        <h3 className="font-semibold text-sage-900 group-hover:text-sage-700 transition-colors truncate">{doctor.name}</h3>
        <p className="text-sage-500 text-sm">{doctor.specialization}</p>
        <span className="inline-block mt-1.5 text-xs bg-sage-50 text-sage-600 px-2.5 py-0.5 rounded-full border border-sage-100">
          {doctor.department_name}
        </span>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-3 mb-4">
      <div className="flex items-center gap-1.5 text-xs text-sage-500">
        <Clock className="w-3.5 h-3.5 text-sage-400" />
        {doctor.experience_years} yrs exp.
      </div>
      <div className="flex items-center gap-1.5 text-xs text-sage-500">
        <DollarSign className="w-3.5 h-3.5 text-sage-400" />
        ${doctor.consultation_fee}
      </div>
    </div>

    <p className="text-xs text-sage-400 line-clamp-2 flex-1 mb-4">{doctor.bio}</p>

    <div className="flex items-center justify-between pt-3 border-t border-sage-50">
      <div className="flex flex-wrap gap-1">
        {doctor.available_days?.split(',').slice(0, 3).map(d => (
          <span key={d} className="text-xs bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md">{d}</span>
        ))}
        {doctor.available_days?.split(',').length > 3 && (
          <span className="text-xs text-sage-400">+{doctor.available_days.split(',').length - 3}</span>
        )}
      </div>
      <div className="flex items-center gap-1 text-sage-500 text-xs group-hover:text-sage-700 transition-colors">
        Book <ChevronRight className="w-3.5 h-3.5" />
      </div>
    </div>
  </Link>
);

const DoctorsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [deptFilter, setDeptFilter] = useState(searchParams.get('department_id') || '');

  useEffect(() => {
    getDepartments().then(res => setDepartments(res.data.departments)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (deptFilter) params.department_id = deptFilter;

    getDoctors(params)
      .then(res => setDoctors(res.data.doctors))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, deptFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (search) params.search = search;
    if (deptFilter) params.department_id = deptFilter;
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-sage-900 mb-2">Find Your Doctor</h1>
        <p className="text-sage-500">Choose from our network of expert specialists</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-sage-100 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <div className="flex-1 flex items-center gap-2 bg-sage-50 border border-sage-100 rounded-xl px-4">
            <Search className="w-4 h-4 text-sage-400" />
            <input
              type="text"
              placeholder="Search doctors, specialties..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-transparent py-2.5 text-sm focus:outline-none text-sage-700 placeholder-sage-400"
            />
          </div>
          <button type="submit" className="px-5 py-2 bg-sage-600 text-white rounded-xl text-sm font-medium hover:bg-sage-700 transition-colors">
            Search
          </button>
        </form>

        <div className="flex items-center gap-2 sm:w-52">
          <Filter className="w-4 h-4 text-sage-400 flex-shrink-0" />
          <select
            value={deptFilter}
            onChange={e => { setDeptFilter(e.target.value); setSearchParams(e.target.value ? { department_id: e.target.value } : {}); }}
            className="flex-1 bg-sage-50 border border-sage-100 rounded-xl px-3 py-2.5 text-sm text-sage-700 focus:border-sage-300 transition-colors"
          >
            <option value="">All Departments</option>
            {departments.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-sage-100 p-6 animate-pulse">
              <div className="flex gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-sage-100" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-sage-100 rounded w-3/4" />
                  <div className="h-3 bg-sage-100 rounded w-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-sage-100 rounded" />
                <div className="h-3 bg-sage-100 rounded w-4/5" />
              </div>
            </div>
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-16">
          <Stethoscope className="w-12 h-12 text-sage-200 mx-auto mb-4" />
          <h3 className="font-semibold text-sage-700 mb-2">No doctors found</h3>
          <p className="text-sage-400 text-sm">Try adjusting your filters or search terms</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-sage-500 mb-4">{doctors.length} doctor{doctors.length !== 1 ? 's' : ''} found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {doctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default DoctorsPage;
