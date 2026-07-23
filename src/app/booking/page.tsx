"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import { Calendar as CalendarIcon, Clock, User, Scissors, CheckCircle } from "lucide-react";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] flex items-center justify-center pt-20">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
            className="w-24 h-24 mx-auto rounded-full bg-[var(--color-sajjad-gold)]/10 flex items-center justify-center mb-8"
          >
            <CheckCircle className="w-12 h-12 text-[var(--color-sajjad-gold)]" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-4">
            Appointment <span className="text-[var(--color-sajjad-gold)]">Confirmed.</span>
          </h1>
          <p className="text-white/60 font-light text-lg mb-8 max-w-md mx-auto">
            Your reservation has been secured. We look forward to providing you with an unparalleled grooming experience.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="px-8 py-4 bg-transparent border border-white/20 text-white hover:bg-white/5 transition-colors uppercase tracking-widest text-sm"
          >
            Return to Home
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--color-sajjad-pure-black)] pt-32 pb-24 relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <TextReveal as="h1" className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4">
            Reserve <span className="text-[var(--color-sajjad-gold)]">Your Chair.</span>
          </TextReveal>
          <TextReveal as="p" delay={0.2} className="text-white/60 font-light">
            Select your preferences below to secure your appointment.
          </TextReveal>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-white/10 -z-10" />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] bg-[var(--color-sajjad-gold)] -z-10 transition-all duration-500" 
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          />
          
          {[1, 2, 3].map((num) => (
            <div 
              key={num} 
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm transition-colors duration-500 ${
                step >= num ? 'bg-[var(--color-sajjad-gold)] text-black font-bold' : 'bg-[var(--color-sajjad-charcoal)] border border-white/20 text-white/50'
              }`}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Form Area */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-sm shadow-2xl">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              
              {/* Step 1: Service & Barber */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <label className="flex items-center gap-2 text-white/80 uppercase tracking-widest text-xs mb-4">
                      <Scissors className="w-4 h-4 text-[var(--color-sajjad-gold)]" /> Select Service
                    </label>
                    <select className="w-full bg-[var(--color-sajjad-charcoal)] border border-white/10 text-white p-4 focus:outline-none focus:border-[var(--color-sajjad-gold)] appearance-none rounded-none">
                      <option>The Prestige ($110)</option>
                      <option>Signature Hair Cut ($65)</option>
                      <option>Royal Shave ($55)</option>
                      <option>Luxury Facial ($85)</option>
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-white/80 uppercase tracking-widest text-xs mb-4">
                      <User className="w-4 h-4 text-[var(--color-sajjad-gold)]" /> Select Professional
                    </label>
                    <select className="w-full bg-[var(--color-sajjad-charcoal)] border border-white/10 text-white p-4 focus:outline-none focus:border-[var(--color-sajjad-gold)] appearance-none rounded-none">
                      <option>Sajjad Ali (Master Barber)</option>
                      <option>Marcus Thorne (Senior Stylist)</option>
                      <option>Elias Vance (Grooming Specialist)</option>
                      <option>Anyone Available</option>
                    </select>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Date & Time */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div>
                    <label className="flex items-center gap-2 text-white/80 uppercase tracking-widest text-xs mb-4">
                      <CalendarIcon className="w-4 h-4 text-[var(--color-sajjad-gold)]" /> Select Date
                    </label>
                    <input type="date" className="w-full bg-[var(--color-sajjad-charcoal)] border border-white/10 text-white p-4 focus:outline-none focus:border-[var(--color-sajjad-gold)] rounded-none" />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-white/80 uppercase tracking-widest text-xs mb-4">
                      <Clock className="w-4 h-4 text-[var(--color-sajjad-gold)]" /> Select Time
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      {['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'].map(time => (
                        <div key={time} className="border border-white/10 text-center p-3 text-white/60 hover:bg-[var(--color-sajjad-gold)]/10 hover:text-[var(--color-sajjad-gold)] hover:border-[var(--color-sajjad-gold)] cursor-pointer transition-colors">
                          {time}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Details */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="text-white/80 uppercase tracking-widest text-xs mb-2 block">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors" />
                  </div>
                  <div>
                    <label className="text-white/80 uppercase tracking-widest text-xs mb-2 block">Phone Number</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors" />
                  </div>
                  <div>
                    <label className="text-white/80 uppercase tracking-widest text-xs mb-2 block">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors" />
                  </div>
                  <div>
                    <label className="text-white/80 uppercase tracking-widest text-xs mb-2 block">Special Requests</label>
                    <textarea rows={2} className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:outline-none focus:border-[var(--color-sajjad-gold)] transition-colors" />
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12 pt-8 border-t border-white/10">
              {step > 1 ? (
                <button 
                  type="button" 
                  onClick={handlePrev}
                  className="text-white/60 hover:text-white uppercase tracking-widest text-sm transition-colors"
                >
                  Back
                </button>
              ) : <div></div>}
              
              {step < 3 ? (
                <button 
                  type="button" 
                  onClick={handleNext}
                  className="bg-[var(--color-sajjad-gold)] text-black px-8 py-3 uppercase tracking-widest text-sm font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  Continue
                </button>
              ) : (
                <button 
                  type="submit"
                  className="bg-[var(--color-sajjad-gold)] text-black px-8 py-3 uppercase tracking-widest text-sm font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                >
                  Confirm Booking
                </button>
              )}
            </div>
          </form>
        </div>

      </div>
    </main>
  );
}
