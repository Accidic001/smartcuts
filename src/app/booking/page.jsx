"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, MessageCircle, Info } from 'lucide-react';

export default function Booking(){
  const [form, setForm] = useState({name:'', phone:'', date:'', time:'', service:''});
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const whatsappNumber = '2349071082180';

  const services = [
    { name: 'Classic Haircut', duration: '30 min', price: '₦2,500' },
    { name: 'Beard Grooming', duration: '20 min', price: '₦1,200' },
    { name: 'Royal Shave', duration: '25 min', price: '₦1,500' },
    { name: 'Haircut & Beard', duration: '45 min', price: '₦3,500' },
    { name: 'Kids Cut', duration: '25 min', price: '₦2,000' }
  ];

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  function validateForm() {
    if (!form.name.trim()) return "Please enter your name";
    if (!form.phone.trim()) return "Please enter your phone number";
    if (!form.service) return "Please select a service";
    if (!form.date) return "Please select a date";
    if (!form.time) return "Please select a time";
    
    // Basic phone validation
    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
    if (!phoneRegex.test(form.phone)) return "Please enter a valid phone number";
    
    // Date validation
    const selectedDate = new Date(form.date);
    const currentDate = new Date();
    if (selectedDate < currentDate.setHours(0,0,0,0)) return "Please select a future date";
    
    return null;
  }

  async function submit(e){
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      alert(validationError);
      return;
    }

    setIsLoading(true);
    
    try {
      const msg = encodeURIComponent(
        `New Barber Appointment Request:%0A%0A` +
        `👤 Name: ${form.name}%0A` +
        `📞 Phone: ${form.phone}%0A` +
        `✂️ Service: ${form.service}%0A` +
        `📅 Date: ${form.date}%0A` +
        `⏰ Time: ${form.time}%0A%0A` +
        `_I'd like to confirm this appointment_`
      );
      const url = `https://wa.me/${whatsappNumber}?text=${msg}`;
      
      // Small delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      window.open(url, '_blank');
      setSent(true);
    } catch (error) {
      alert('Failed to send booking request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  function resetForm() {
    setForm({name:'', phone:'', date:'', time:'', service:''});
    setSent(false);
  }

  return (
    <section className="py-20 px-6 md:px-20 text-white min-h-screen bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Book Your Appointment</h1>
          <p className="text-xl text-gray-300">
            Ready for a transformation? Let's schedule your perfect grooming session.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm"
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center p-8"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="text-green-400" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Booking Request Sent!</h3>
                <p className="text-gray-300 mb-6">
                  Your WhatsApp chat has opened. Please confirm your appointment details with us there.
                </p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={resetForm}
                    className="bg-brand text-black px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-brand/25 transition-all"
                  >
                    Book Another
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-brand/20 rounded-lg">
                    <Calendar className="text-brand" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold">Schedule Your Visit</h2>
                </div>

                <form onSubmit={submit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input 
                        required 
                        value={form.name}
                        onChange={(e)=>setForm({...form, name:e.target.value})}
                        placeholder="Full name"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 focus:border-brand focus:outline-none transition-colors"
                        aria-label="Full name"
                      />
                    </div>

                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input 
                        required 
                        value={form.phone}
                        onChange={(e)=>setForm({...form, phone:e.target.value})}
                        placeholder="Phone (WhatsApp preferred)"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 focus:border-brand focus:outline-none transition-colors"
                        aria-label="Phone number"
                      />
                    </div>

                    <div className="relative">
                      <select
                        required
                        value={form.service}
                        onChange={(e)=>setForm({...form, service:e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-10 py-4 focus:border-brand focus:outline-none transition-colors appearance-none"
                        aria-label="Select service"
                      >
                        <option value="">Select Service</option>
                        {services.map(service => (
                          <option key={service.name} value={service.name}>
                            {service.name} - {service.price} ({service.duration})
                          </option>
                        ))}
                      </select>
                      <Info className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input 
                          type="date"
                          required
                          value={form.date}
                          min={today}
                          onChange={(e)=>setForm({...form, date:e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 focus:border-brand focus:outline-none transition-colors"
                          aria-label="Appointment date"
                        />
                      </div>

                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input 
                          type="time"
                          required
                          value={form.time}
                          onChange={(e)=>setForm({...form, time:e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 focus:border-brand focus:outline-none transition-colors"
                          aria-label="Appointment time"
                        />
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: isLoading ? 1 : 1.02 }}
                    whileTap={{ scale: isLoading ? 1 : 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-brand text-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-brand/25 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <MessageCircle size={20} />
                        Send via WhatsApp
                      </>
                    )}
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>

          {/* Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4">📍 Location</h3>
              <p className="text-gray-300">123 Barber Street<br />City Center, Nigeria</p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4">🕒 Opening Hours</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            <div className="bg-brand/10 rounded-2xl p-6 border border-brand/20">
              <h3 className="text-xl font-semibold mb-3 text-brand">💡 Quick Tip</h3>
              <p className="text-gray-300">
                For same-day appointments, please call us directly. We recommend booking 24 hours in advance for your preferred time slot.
              </p>
            </div>

            {/* Services Preview */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-4">✂️ Popular Services</h3>
              <div className="space-y-3">
                {services.slice(0, 3).map(service => (
                  <div key={service.name} className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-gray-300">{service.name}</span>
                    <span className="text-brand font-semibold">{service.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}