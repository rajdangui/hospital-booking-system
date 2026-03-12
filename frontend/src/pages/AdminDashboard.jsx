import React, { useEffect, useState } from 'react';
import { getStats, getAppointments, updateAppointmentStatus, updateAppointmentNotes } from '../services/api';
import { Calendar, Users, Stethoscope, Activity, CheckCircle, Clock, X, FileText, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { format, parseISO } from 'date-fns';

const StatCard = ({ label, value, icon, color, sub }) => (
  <div className="bg-white rounded-2xl border border-sage-100 p-5 card-hover">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-medium text-sage-400 uppercase tracking-wider mb-1">{label}</p>
        <p className="font-display text-3xl font-bold text-sage-900">{value ?? '—'}</p>
        {sub && <p className="text-xs text-sage-400 mt-1">{sub}</p>}
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const cfg = {
    pending: 'badge-pending',
    confirmed: 'badge-confirmed',
    completed: 'badge-completed',
    cancelled: 'badge-cancelled',
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${cfg[status] || ''}`}>
      {status}
    </span>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [notes, setNotes] = useState('');
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    getStats().then(res => setStats(res.data.stats)).catch(() => {});
  }, []);

  const fetchAppointments = () => {
    setLoading(true);
    const params = filter !== 'all' ? { status: filter } : {};
    getAppointments(params)
      .then(res => setAppointments(res.data.appointments))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, [filter]);

  const handleStatusUpdate = async (id, status) => {
    setUpdating(id + status);
    try {
      await updateAppointmentStatus(id, status);
      toast.success(`Appointment ${status}`);
      fetchAppointments();
      if (stats) getStats().then(r => setStats(r.data.stats)).catch(() => {});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally {
      setUpdating(null);
    }
  };

  const handleNoteSave = async () => {
    if (!selectedAppt) return;
    try {
      await updateAppointmentNotes(selectedAppt.id, notes);
      toast.success('Notes saved');
      setSelectedAppt(null);
      fetchAppointments();
    } catch {
      toast.error('Failed to save notes');
    }
  };

  const filters = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-sage-900">Admin Dashboard</h1>
        <p className="text-sage-500 text-sm mt-0.5">Manage all hospital appointments and patients</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard label="Total Appts." value={stats.total} icon={<Calendar className="w-5 h-5 text-white" />} color="bg-sage-500" />
          <StatCard label="Today" value={stats.today} icon={<Clock className="w-5 h-5 text-white" />} color="bg-blue-500" />
          <StatCard label="Pending" value={stats.pending} icon={<Activity className="w-5 h-5 text-white" />} color="bg-amber-500" />
          <StatCard label="Confirmed" value={stats.confirmed} icon={<CheckCircle className="w-5 h-5 text-white" />} color="bg-emerald-500" />
          <StatCard label="Patients" value={stats.total_patients} icon={<Users className="w-5 h-5 text-white" />} color="bg-purple-500" />
          <StatCard label="Doctors" value={stats.total_doctors} icon={<Stethoscope className="w-5 h-5 text-white" />} color="bg-rose-500" />
        </div>
      )}

      {/* Appointments Table */}
      <div className="bg-white rounded-2xl border border-sage-100 overflow-hidden">
        <div className="p-5 border-b border-sage-50 flex items-center justify-between gap-4">
          <h2 className="font-semibold text-sage-900">All Appointments</h2>
          <div className="flex gap-1.5 overflow-x-auto">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all
                  ${filter === f ? 'bg-sage-600 text-white' : 'bg-sage-50 text-sage-500 hover:bg-sage-100'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sage-400 text-sm">Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="p-12 text-center">
            <Calendar className="w-10 h-10 text-sage-200 mx-auto mb-3" />
            <p className="text-sage-400 text-sm">No {filter !== 'all' ? filter : ''} appointments found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sage-50">
                  {['Patient', 'Doctor', 'Date & Time', 'Dept.', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-sage-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-50">
                {appointments.map(appt => {
                  const dateStr = (() => {
                    try { return format(parseISO(appt.appointment_date.split('T')[0]), 'MMM d, yyyy'); }
                    catch { return appt.appointment_date; }
                  })();

                  return (
                    <tr key={appt.id} className="hover:bg-sage-50/50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-sage-800 text-sm">{appt.patient_name}</div>
                        <div className="text-xs text-sage-400">{appt.patient_email}</div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="text-sm text-sage-700">{appt.doctor_name}</div>
                        <div className="text-xs text-sage-400">{appt.specialization}</div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="text-sm text-sage-700">{dateStr}</div>
                        <div className="text-xs text-sage-400">{appt.appointment_time?.slice(0, 5)}</div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs text-sage-500">{appt.department_name}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={appt.status} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex gap-1.5 flex-wrap">
                          {appt.status === 'pending' && (
                            <button
                              onClick={() => handleStatusUpdate(appt.id, 'confirmed')}
                              disabled={!!updating}
                              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 rounded-lg transition-colors disabled:opacity-50"
                            >
                              <CheckCircle className="w-3 h-3" />
                              Confirm
                            </button>
                          )}
                          {appt.status === 'confirmed' && (
                            <button
                              onClick={() => handleStatusUpdate(appt.id, 'completed')}
                              disabled={!!updating}
                              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-lg transition-colors disabled:opacity-50"
                            >
                              <CheckCircle className="w-3 h-3" />
                              Complete
                            </button>
                          )}
                          {['pending', 'confirmed'].includes(appt.status) && (
                            <button
                              onClick={() => handleStatusUpdate(appt.id, 'cancelled')}
                              disabled={!!updating}
                              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-500 bg-red-50 hover:bg-red-100 border border-red-100 rounded-lg transition-colors disabled:opacity-50"
                            >
                              <X className="w-3 h-3" />
                              Cancel
                            </button>
                          )}
                          <button
                            onClick={() => { setSelectedAppt(appt); setNotes(appt.notes || ''); }}
                            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-sage-500 bg-sage-50 hover:bg-sage-100 border border-sage-100 rounded-lg transition-colors"
                          >
                            <FileText className="w-3 h-3" />
                            Notes
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Notes Modal */}
      {selectedAppt && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelectedAppt(null)}>
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md animate-fade-up" onClick={e => e.stopPropagation()}>
            <h3 className="font-semibold text-sage-900 mb-1">Doctor's Notes</h3>
            <p className="text-xs text-sage-400 mb-4">
              {selectedAppt.patient_name} — {selectedAppt.doctor_name}
            </p>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Add notes about the appointment, diagnosis, prescription..."
              rows={5}
              className="w-full px-4 py-3 border border-sage-200 rounded-xl text-sm resize-none focus:border-sage-400 transition-colors bg-sage-50 mb-4"
            />
            <div className="flex gap-3">
              <button onClick={() => setSelectedAppt(null)} className="flex-1 py-2.5 border border-sage-200 text-sage-600 rounded-xl text-sm font-medium hover:bg-sage-50 transition-colors">
                Cancel
              </button>
              <button onClick={handleNoteSave} className="flex-1 py-2.5 bg-sage-600 text-white rounded-xl text-sm font-semibold hover:bg-sage-700 transition-colors">
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
