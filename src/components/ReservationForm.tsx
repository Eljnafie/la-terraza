import React, { useState } from 'react';
import { Calendar, Clock, Users, ArrowLeft, Send } from 'lucide-react';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    requests: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // The restaurant's WhatsApp number (country code + number, without '+')
    const whatsappNumber = "212603961280"; 
    
    // Formatting the message for WhatsApp
    const message = `🍽️ *New Reservation Request / طلب حجز جديد* 🍽️

*Name / الاسم:* ${formData.name}
*Phone / الهاتف:* ${formData.phone}
*Date / التاريخ:* ${formData.date}
*Time / الوقت:* ${formData.time}
*Guests / الأشخاص:* ${formData.guests}
*Special Requests / طلبات خاصة:* ${formData.requests || "None / لا يوجد"}

_Sent from La Terraza Website_`;

    // Create the WhatsApp link
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#fcf9f2] font-sans flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full border border-cyan-800/10 text-center">
          <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#1e3c50] mb-4">Reservation Confirmed</h2>
          <p className="text-cyan-800/70 mb-8">
            Thank you, {formData.name}! We have received your reservation request for {new Date(formData.date).toLocaleDateString()} at {formData.time}. We will confirm it with you shortly.
          </p>
          <a href="#" onClick={() => window.location.hash = ''} className="inline-block px-6 py-3 bg-[#1e3c50] hover:bg-[#2a526d] text-white rounded-lg font-medium transition-colors">
            Return to Menu
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcf9f2] text-[#1e3c50] font-sans flex flex-col">
      <header className="bg-[#1e3c50] text-[#fcf9f2] py-4 px-6 shadow-md flex items-center sticky top-0 z-50">
        <a href="#" className="hover:bg-white/10 p-2 rounded-full transition-colors mr-4">
          <ArrowLeft size={24} />
        </a>
        <h1 className="font-serif text-2xl font-bold">Book a Table</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-[#fcf9f2]">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-4xl font-bold text-[#1e3c50] mb-3">Reserve Your Spot</h2>
            <p className="text-cyan-800/70">Join us at La Terraza for an unforgettable dining experience.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-cyan-800/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-cyan-900">Full Name / الاسم الكامل</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1e3c50] outline-none transition-shadow"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-cyan-900">Phone Number / رقم الهاتف</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1e3c50] outline-none transition-shadow"
                  placeholder="+212 600-000000"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-cyan-900">
                  <Calendar size={16} />
                  Date / التاريخ
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1e3c50] outline-none transition-shadow"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-cyan-900">
                  <Clock size={16} />
                  Time / الوقت
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1e3c50] outline-none transition-shadow"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="flex items-center gap-2 text-sm font-medium text-cyan-900">
                  <Users size={16} />
                  Party Size / عدد الأشخاص
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1e3c50] outline-none transition-shadow"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '10+'].map((num) => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-medium text-cyan-900">Special Requests / طلبات خاصة</label>
                <textarea
                  name="requests"
                  value={formData.requests}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-[#f8fbod] border border-cyan-800/20 rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#1e3c50] outline-none transition-shadow resize-none"
                  placeholder="Any allergies, special occasions, or seating preferences?"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#1e3c50] hover:bg-[#2a526d] text-white rounded-lg font-medium text-lg transition-colors shadow-md flex items-center justify-center gap-2 mt-8"
            >
              <Send size={20} />
              Confirm Reservation
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
