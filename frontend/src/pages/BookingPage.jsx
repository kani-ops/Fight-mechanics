import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    slot: '',
    date: ''
  });

  const slots = [
    '06:00 AM - 07:30 AM',
    '08:00 AM - 09:30 AM',
    '10:00 AM - 11:30 AM',
    '04:30 PM - 06:00 PM',
    '06:30 PM - 08:00 PM',
    '08:30 PM - 10:00 PM'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 mt-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase mb-4 tracking-tighter">
            Book Your <span className="text-primary">Trial</span>
          </h1>
          <p className="text-muted uppercase tracking-widest text-sm">Experience the mechanics of combat</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center max-w-md mx-auto mb-16 relative">
          <div className="absolute h-0.5 bg-white/10 w-full top-1/2 -translate-y-1/2 z-0" />
          <div className={`absolute h-0.5 bg-primary transition-all duration-500 top-1/2 -translate-y-1/2 z-0 ${step === 1 ? 'w-0' : step === 2 ? 'w-1/2' : 'w-full'}`} />
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`w-10 h-10 rounded-full flex items-center justify-center relative z-10 font-bold transition-all duration-300 ${step >= s ? 'bg-primary text-background' : 'bg-secondary text-muted'}`}
            >
              {s === 3 && step === 3 ? <CheckCircle size={20} /> : s}
            </div>
          ))}
        </div>

        <div className="glass-gold p-8 md:p-12 rounded-3xl border-primary/20">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <User className="text-primary" /> Personal Details
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-bold text-muted mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-primary transition-all text-lg"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-bold text-muted mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+1 234 567 890" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 outline-none focus:border-primary transition-all text-lg"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <button 
                  onClick={() => setStep(2)}
                  disabled={!formData.name || !formData.phone}
                  className="btn-primary w-full py-5 text-lg uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <Clock className="text-primary" /> Select Slot
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setFormData({...formData, slot})}
                    className={`p-4 rounded-xl border text-left transition-all ${formData.slot === slot ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 hover:border-primary/50'}`}
                  >
                    <span className="text-sm font-bold block mb-1 uppercase tracking-tight">Morning Session</span>
                    <span className="text-lg">{slot}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="btn-outline flex-1">Back</button>
                <button 
                  onClick={handleSubmit} 
                  disabled={!formData.slot}
                  className="btn-primary flex-[2] disabled:opacity-50"
                >
                  Confirm Booking
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-10"
            >
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle size={48} className="text-primary" />
              </div>
              <h2 className="text-3xl font-black uppercase mb-4 tracking-tight">Booking Confirmed!</h2>
              <p className="text-muted mb-8 max-w-sm mx-auto">
                We've reserved your slot for <span className="text-white font-bold">{formData.slot}</span>. See you at the academy, <span className="text-white font-bold">{formData.name}</span>!
              </p>
              <button 
                onClick={() => window.location.href = '/dashboard'}
                className="btn-primary px-12"
              >
                Go to Dashboard
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
