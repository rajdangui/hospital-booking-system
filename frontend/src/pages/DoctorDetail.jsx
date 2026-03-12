import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDoctor, getDoctorSlots, bookAppointment } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowLeft, Calendar, Clock, DollarSign, 
  Award, MapPin, Phone, CheckCircle, ChevronLeft, ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import { format, addDays, startOfToday, isSameDay } from 'date-fns';

const DoctorDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(startOfToday());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(true);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [booking, setBooking] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);
  const [step, setStep] = useState(1); // 1: info, 2: slots, 3: confirm

  const today = startOfToday();
  const weekStart = addDays(today, weekOffset * 7);
  const weekDays = [...Array(7)].map((_, i) => addDays(weekStart, i));

  useEffect(() => {
    setLoading(true);
    getDoctor(id)
      .then(res => { setDoctor(res.data.doctor); setLoading(false); })
      .catch(() => { navigate('/doctors'); });
  }, [id]);

  useEffect(() => {
    if (!doctor) return;
    setSlotsLoading(true);
    setSelectedSlot(null);
    getDoctorSlots(id, format(selectedDate, 'yyyy-MM-dd'))
      .then(res => { setSlots(res.data.slots); setSlotsLoading(false); })
      .catch(() => setSlotsLoading(false));
  }, [doctor, selectedDate]);

  const handleBook = async () => {
    if (!user) { navigate('/login'); return; }
    if (!selectedSlot) { toast.error('Please select a time slot'); return; }

    setBooking(true);
    try {
      await bookAppointment({
        doctor_id: id,
        appointment_date: format(selectedDate, 'yyyy-MM-dd'),
        appointment_time: selectedSlot,
        reason,
      });
      toast.success('Appointment booked successfully!');
      navigate('/appointments');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  const dayName = (date) => {
    const days = doctor?.available_days?.split(',') || [];
    const d = format(date, 'EEE');
    return days.includes(d);
  };

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-sage-100 rounded w-1/3" />
        <div className="h-48 bg-sage-100 rounded-2xl" />
        <div className="h-64 bg-sage-100 rounded-2xl" />
      </div>
    </div>
  );

  if (!doctor) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back */}
      <button onClick={() => navigate('/doctors')} className="flex items-center gap-1.5 text-sage-500 hover:text-sage-700 transition-colors text-sm mb-6 font-medium">
        <ArrowLeft className="w-4 h-4" />
        Back to Doctors
      </button>

      {/* Doctor Card */}
      <div className="bg-white rounded-2xl border border-sage-100 p-6 mb-6">
        <div className="flex items-start gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sage-100 to-sage-200 flex items-center justify-center font-display font-bold text-sage-600 text-2xl flex-shrink-0">
            {doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-2xl font-bold text-sage-900">{doctor.name}</h1>
            <p className="text-sage-500">{doctor.specialization}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="text-xs bg-sage-50 text-sage-600 px-3 py-1 rounded-full border border-sage-100">{doctor.department_name}</span>
              <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100">{doctor.qualification}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-sage-50">
          {[
            { icon: <Award className="w-4 h-4" />, label: 'Experience', val: `${doctor.experience_years} years` },
            { icon: <DollarSign className="w-4 h-4" />, label: 'Consultation', val: `$${doctor.consultation_fee}` },
            { icon: <Clock className="w-4 h-4" />, label: 'Slot Duration', val: `${doctor.slot_duration} min` },
            { icon: <Calendar className="w-4 h-4" />, label: 'Available', val: doctor.available_days?.split(',').length + ' days/wk' },
          ].map(item => (
            <div key={item.label} className="text-center p-3 bg-sage-50 rounded-xl">
              <div className="flex justify-center text-sage-400 mb-1">{item.icon}</div>
              <div className="font-semibold text-sage-800 text-sm">{item.val}</div>
              <div className="text-xs text-sage-400">{item.label}</div>
            </div>
          ))}
        </div>

        {doctor.bio && (
          <div className="mt-4 pt-4 border-t border-sage-50">
            <h3 className="font-semibold text-sage-800 mb-2 text-sm">About</h3>
            <p className="text-sage-500 text-sm leading-relaxed">{doctor.bio}</p>
          </div>
        )}
      </div>

      {/* Booking Section */}
      <div className="bg-white rounded-2xl border border-sage-100 overflow-hidden">
        <div className="p-5 border-b border-sage-50">
          <h2 className="font-semibold text-sage-900">Book Appointment</h2>
          <p className="text-sage-400 text-sm mt-0.5">Select your preferred date and time</p>
        </div>

        {/* Date Picker */}
        <div className="p-5 border-b border-sage-50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-sage-700">{format(weekStart, 'MMMM yyyy')}</span>
            <div className="flex gap-1">
              <button 
                onClick={() => setWeekOffset(Math.max(0, weekOffset - 1))} 
                disabled={weekOffset === 0}
                className="p-1.5 rounded-lg hover:bg-sage-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-sage-600" />
              </button>
              <button 
                onClick={() => setWeekOffset(weekOffset + 1)} 
                className="p-1.5 rounded-lg hover:bg-sage-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-sage-600" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {weekDays.map((date) => {
              const isSelected = isSameDay(date, selectedDate);
              const isAvailable = dayName(date) && date >= today;
              const isPast = date < today;

              return (
                <button
                  key={date.toISOString()}
                  onClick={() => isAvailable && setSelectedDate(date)}
                  disabled={!isAvailable}
                  className={`flex flex-col items-center gap-0.5 py-2.5 px-1 rounded-xl text-xs transition-all
                    ${isSelected ? 'bg-sage-600 text-white shadow-md' : ''}
                    ${!isSelected && isAvailable ? 'hover:bg-sage-50 text-sage-600 cursor-pointer' : ''}
                    ${isPast || !isAvailable ? 'opacity-35 cursor-not-allowed' : ''}
                  `}
                >
                  <span className={`font-medium ${isSelected ? 'text-white/80' : 'text-sage-400'}`} style={{ fontSize: '0.65rem' }}>
                    {format(date, 'EEE')}
                  </span>
                  <span className="font-bold text-sm">{format(date, 'd')}</span>
                  {isSameDay(date, today) && !isSelected && (
                    <div className="w-1 h-1 rounded-full bg-sage-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Slots */}
        <div className="p-5 border-b border-sage-50">
          <h3 className="text-sm font-medium text-sage-700 mb-3">
            Available Slots — {format(selectedDate, 'EEEE, MMMM d')}
          </h3>
          {slotsLoading ? (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="h-9 bg-sage-50 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : slots.length === 0 ? (
            <p className="text-sage-400 text-sm text-center py-4">No slots available for this date</p>
          ) : (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {slots.map(slot => (
                <button
                  key={slot.time}
                  onClick={() => slot.available && setSelectedSlot(slot.time === selectedSlot ? null : slot.time)}
                  disabled={!slot.available}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all
                    ${slot.time === selectedSlot ? 'slot-selected' : slot.available ? 'slot-available' : 'slot-booked'}
                  `}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Reason */}
        <div className="p-5 border-b border-sage-50">
          <label className="block text-sm font-medium text-sage-700 mb-2">Reason for Visit (optional)</label>
          <textarea
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder="Briefly describe your symptoms or reason for the appointment..."
            rows={3}
            className="w-full px-4 py-3 border border-sage-200 rounded-xl text-sm resize-none focus:border-sage-400 transition-colors bg-sage-50"
          />
        </div>

        {/* Book Button */}
        <div className="p-5">
          {selectedSlot && (
            <div className="flex items-center gap-2 mb-4 text-sm text-sage-600 bg-sage-50 px-4 py-2.5 rounded-xl">
              <CheckCircle className="w-4 h-4 text-sage-500" />
              <span><strong>{format(selectedDate, 'MMM d')}</strong> at <strong>{selectedSlot}</strong> — ${doctor.consultation_fee}</span>
            </div>
          )}
          <button
            onClick={handleBook}
            disabled={!selectedSlot || booking}
            className="w-full py-3.5 bg-sage-600 text-white rounded-xl font-semibold hover:bg-sage-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md text-sm"
          >
            {!user ? 'Sign in to Book' : booking ? 'Booking...' : selectedSlot ? 'Confirm Appointment' : 'Select a Time Slot'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetailPage;
