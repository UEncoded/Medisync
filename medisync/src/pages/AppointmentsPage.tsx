import React, { useState } from 'react';
import { Search, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const doctors = [
  { initials: 'EN', name: 'Dr. Emeka Nwosu', specialty: 'Cardiologist', exp: '14 yrs exp.', rating: 4.9, reviews: 214, avail: 'Today', bg: 'bg-blue-100 text-blue-700' },
  { initials: 'AB', name: 'Dr. Aisha Bello', specialty: 'Endocrinologist', exp: '11 yrs exp.', rating: 4.8, reviews: 187, avail: 'Tomorrow', bg: 'bg-teal-100 text-teal-700' },
  { initials: 'YA', name: 'Dr. Yemi Adeyemi', specialty: 'General Practitioner', exp: '8 yrs exp.', rating: 4.7, reviews: 342, avail: 'Today', bg: 'bg-green-100 text-green-700' },
  { initials: 'CO', name: 'Dr. Chidi Okonkwo', specialty: 'Neurologist', exp: '16 yrs exp.', rating: 4.9, reviews: 156, avail: 'June 30', bg: 'bg-purple-100 text-purple-700' },
];

const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'];
const bookedSlots = ['9:30 AM', '10:00 AM', '3:00 PM'];
const calDays = Array.from({ length: 30 }, (_, i) => i + 1);

const availColors: Record<string, string> = { Today: 'badge-green', Tomorrow: 'badge-blue', default: 'badge-gray' };

export const AppointmentsPage: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(0);
  const [selectedDate, setSelectedDate] = useState(28);
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [consultType, setConsultType] = useState<'In-Person' | 'Telemedicine'>('In-Person');
  const [booked, setBooked] = useState(false);

  const doc = doctors[selectedDoctor];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Book an Appointment</h1>
        <p className="text-slate-500 text-sm mt-1">Find the right specialist and choose a convenient time</p>
      </div>

      {/* Search & Filters */}
      <div className="section-card">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="input-field pl-9" placeholder="Search doctor, specialty..." />
          </div>
          <select className="input-field sm:w-48">
            <option>All Specialties</option>
            <option>Cardiologist</option>
            <option>Endocrinologist</option>
            <option>Neurologist</option>
            <option>General Practitioner</option>
          </select>
          <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-4 py-2 border border-slate-200">
            <span className={`text-sm font-medium ${consultType === 'In-Person' ? 'text-slate-900' : 'text-slate-400'}`}>In-Person</span>
            <button onClick={() => setConsultType(c => c === 'In-Person' ? 'Telemedicine' : 'In-Person')}
              className={`w-10 h-5 rounded-full transition-colors relative ${consultType === 'Telemedicine' ? 'bg-blue-600' : 'bg-slate-300'}`}>
              <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${consultType === 'Telemedicine' ? 'left-5' : 'left-0.5'}`} />
            </button>
            <span className={`text-sm font-medium ${consultType === 'Telemedicine' ? 'text-slate-900' : 'text-slate-400'}`}>Telemedicine</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Doctor List */}
          <div className="space-y-3">
            {doctors.map((doc, i) => (
              <div key={i} onClick={() => setSelectedDoctor(i)}
                className={`section-card cursor-pointer transition-all hover:shadow-md ${selectedDoctor === i ? 'ring-2 ring-blue-500 border-blue-200' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${doc.bg} rounded-2xl flex items-center justify-center font-bold text-sm flex-shrink-0`}>{doc.initials}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900">{doc.name}</p>
                    <p className="text-sm text-slate-500">{doc.specialty} · {doc.exp}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span className="text-sm font-semibold text-slate-700">{doc.rating}</span>
                      <span className="text-xs text-slate-400">({doc.reviews} reviews)</span>
                    </div>
                  </div>
                  <span className={`badge ${availColors[doc.avail] || availColors.default}`}>{doc.avail}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Calendar */}
          <div className="section-card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-slate-900 text-lg">June 2025</h2>
              <div className="flex gap-1">
                <button className="p-2 hover:bg-slate-100 rounded-lg"><ChevronLeft size={16} /></button>
                <button className="p-2 hover:bg-slate-100 rounded-lg"><ChevronRight size={16} /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <div key={i} className="text-center text-xs font-semibold text-slate-400 py-1">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={`empty-${i}`} className="h-9" />
              ))}
              {calDays.map(day => {
                const isPast = day < 25;
                const isSelected = day === selectedDate;
                const hasEvent = [28, 5, 12].includes(day);
                return (
                  <button key={day} onClick={() => !isPast && setSelectedDate(day)}
                    disabled={isPast}
                    className={`h-9 w-full rounded-xl text-sm font-medium transition-all
                      ${isSelected ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' :
                        isPast ? 'text-slate-300 cursor-not-allowed' :
                          hasEvent ? 'bg-blue-50 text-blue-700 hover:bg-blue-100' :
                            'hover:bg-slate-100 text-slate-700'}`}>
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Slots */}
          <div className="section-card">
            <h2 className="font-bold text-slate-900 text-lg mb-4">Available Times</h2>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map(slot => {
                const isBooked = bookedSlots.includes(slot);
                const isSelected = selectedTime === slot;
                return (
                  <button key={slot} onClick={() => !isBooked && setSelectedTime(slot)} disabled={isBooked}
                    className={`py-3 rounded-xl text-sm font-medium transition-all
                      ${isBooked ? 'bg-slate-100 text-slate-300 cursor-not-allowed line-through' :
                        isSelected ? 'bg-blue-600 text-white shadow-md shadow-blue-200' :
                          'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700 border border-slate-200'}`}>
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Appointment Summary */}
        <div className="section-card h-fit sticky top-6">
          <h2 className="font-bold text-slate-900 text-lg mb-5">Appointment Summary</h2>
          <div className={`flex items-center gap-3 p-3 bg-blue-50 rounded-xl mb-5`}>
            <div className={`w-10 h-10 ${doc.bg} rounded-xl flex items-center justify-center font-bold text-sm`}>{doc.initials}</div>
            <div>
              <p className="font-bold text-slate-900 text-sm">{doc.name}</p>
              <p className="text-xs text-slate-500">{doc.specialty}</p>
            </div>
          </div>
          <div className="space-y-3 mb-6">
            {[
              ['Date', `June ${selectedDate}, 2025`],
              ['Time', selectedTime],
              ['Type', consultType],
              ['Duration', '30 minutes'],
              ['Consultation Fee', '₦15,000'],
            ].map(([label, val]) => (
              <div key={label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-500">{label}</span>
                <span className="text-sm font-bold text-slate-900">{val}</span>
              </div>
            ))}
          </div>

          {booked ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 text-2xl">✓</span>
              </div>
              <p className="font-bold text-green-700">Booking Confirmed!</p>
              <p className="text-xs text-slate-500 mt-1">Confirmation sent to your email</p>
            </div>
          ) : (
            <>
              <button onClick={() => setBooked(true)} className="w-full btn-primary py-3.5 rounded-2xl font-bold mb-3">Confirm Booking</button>
              <p className="text-center text-xs text-slate-400">You can cancel up to 24 hrs before</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
