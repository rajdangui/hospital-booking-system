import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAppointments, updateAppointmentStatus } from '../services/api';
import { Calendar, Clock, Stethoscope, X, CheckCircle, AlertCircle, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { format, parseISO } from 'date-fns';

const StatusBadge = ({ status }) => {
  const cfg = {
    pending: { label: 'Pending', icon: <Clock className="w-3 h-3" /> },
    confirmed: { label: 'Confirmed', icon: <CheckCircle className="w-3 h-3" /> },
    completed: { label: 'Completed', icon: <CheckCircle className="w-3 h-3" /> },
    cancelled: { label: 'Cancelled', icon: <X className="w-3 h-3" /> },
  };
  const c = cfg[status] || cfg.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium badge-${status}`}>
      {c.icon} {c.label}
    </span>
  );
};

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [cancelling, setCancelling] = useState(null);

  const fetchAppointments = () => {
    setLoading(true);
    const params = filter !== 'all' ? { status: filter } : {};
    getAppointments(params)
      .then(res => setAppointments(res.data.appointments))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, [filter]);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    setCancelling(id);
    try {
      await updateAppointmentStatus(id, 'cancelled');
      toast.success('Appointment cancelled');
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally {
      setCancelling(null);
    }
  };

  const filters = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-sage-900">My Appointments</h1>
          <p className="text-sage-500 text-sm mt-0.5">Manage your upcoming and past appointments</p>
        </div>
        <Link to="/doctors" className="flex items-center gap-2 px-4 py-2.5 bg-sage-600 text-white rounded-xl text-sm font-medium hover:bg-sage-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Book New
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all
              ${filter === f 
                ? 'bg-sage-600 text-white shadow-sm' 
                : 'bg-white border border-sage-100 text-sage-500 hover:border-sage-300'
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-sage-100 p-5 animate-pulse">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-sage-100" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-sage-100 rounded w-1/3" />
                  <div className="h-3 bg-sage-100 rounded w-1/4" />
                  <div className="h-3 bg-sage-100 rounded w-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-sage-100">
          <Calendar className="w-12 h-12 text-sage-200 mx-auto mb-3" />
          <h3 className="font-semibold text-sage-700 mb-1">No appointments found</h3>
          <p className="text-sage-400 text-sm mb-5">
            {filter === 'all' ? "You haven't booked any appointments yet." : `No ${filter} appointments.`}
          </p>
          <Link to="/doctors" className="inline-flex items-center gap-2 px-5 py-2.5 bg-sage-600 text-white rounded-xl text-sm font-medium hover:bg-sage-700 transition-colors">
            <Plus className="w-4 h-4" />
            Book an Appointment
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {appointments.map(appt => {
            const dateStr = (() => {
              try { return format(parseISO(appt.appointment_date.split('T')[0]), 'EEEE, MMMM d, yyyy'); }
              catch { return appt.appointment_date; }
            })();
            const canCancel = ['pending', 'confirmed'].includes(appt.status);

            return (
              <div key={appt.id} className="bg-white rounded-2xl border border-sage-100 p-5 hover:border-sage-200 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sage-100 to-sage-200 flex items-center justify-center font-semibold text-sage-600 flex-shrink-0">
                    {appt.doctor_name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-sage-900 text-sm">{appt.doctor_name}</h3>
                        <p className="text-sage-400 text-xs">{appt.specialization}</p>
                      </div>
                      <StatusBadge status={appt.status} />
                    </div>

                    <div className="flex flex-wrap gap-3 mt-3 text-xs text-sage-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-sage-400" />
                        {dateStr}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sage-400" />
                        {appt.appointment_time?.slice(0, 5)}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5 text-sage-400" />
                        {appt.department_name}
                      </div>
                    </div>

                    {appt.reason && (
                      <p className="mt-2 text-xs text-sage-500 bg-sage-50 px-3 py-1.5 rounded-lg">
                        <span className="font-medium">Reason:</span> {appt.reason}
                      </p>
                    )}

                    {appt.notes && (
                      <p className="mt-2 text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                        <span className="font-medium">Doctor's Note:</span> {appt.notes}
                      </p>
                    )}

                    {canCancel && (
                      <div className="mt-3 pt-3 border-t border-sage-50 flex gap-2">
                        <button
                          onClick={() => handleCancel(appt.id)}
                          disabled={cancelling === appt.id}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 border border-red-100 rounded-lg transition-colors disabled:opacity-50"
                        >
                          <X className="w-3.5 h-3.5" />
                          {cancelling === appt.id ? 'Cancelling...' : 'Cancel'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AppointmentsPage;
