import React, { useState, useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MessageCircle, Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitToGoogleSheet } from '../utils/formSubmission';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Show popup after 10 seconds
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const success = await submitToGoogleSheet(formData, "Popup Lead Form");

    if (success) {
      alert("Request Sent! We will call you shortly.");
      setShowPopup(false);
    } else {
      alert("Something went wrong. Please try again later.");
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        <a 
          href="https://wa.me/919253251844" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center text-white hover:scale-110 transition-transform"
        >
          <MessageCircle size={28} />
        </a>
        <a 
          href="tel:+919253251844" 
          className="w-14 h-14 bg-indigo-600 rounded-full shadow-lg shadow-indigo-600/30 flex items-center justify-center text-white hover:scale-110 transition-transform"
        >
          <Phone size={24} />
        </a>
      </div>

      {/* Lead Generation Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden relative"
            >
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 p-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500"
              >
                <X size={20} />
              </button>
              
              <div className="flex flex-col md:flex-row h-full">
                <div className="hidden md:block w-1/3 bg-indigo-600 p-6 flex flex-col justify-center text-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700 opacity-90"></div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">Get Free Counselling</h3>
                    <p className="text-indigo-100 text-sm">Talk to our experts and map your career path.</p>
                  </div>
                </div>
                
                <div className="flex-1 p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Enquire Now</h2>
                  <p className="text-slate-500 mb-6 text-sm">Fill the form to get a callback within 10 mins.</p>
                  
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                      <input type="text" name="name" placeholder="Student Name" required minLength={3} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm" />
                    </div>
                    <div>
                      <input type="tel" name="phone" placeholder="Mobile Number" required pattern="[0-9]{10}" title="10 digit mobile number" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm" />
                    </div>
                    <div>
                      <select name="course" required defaultValue="" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm text-slate-600">
                        <option value="" disabled>Select Course</option>
                        <option value="jee">JEE Main/Adv</option>
                        <option value="neet">NEET</option>
                        <option value="foundation">Foundation</option>
                      </select>
                    </div>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className={`w-full font-bold py-3 rounded-lg transition-colors shadow-lg shadow-indigo-500/20 ${
                        isSubmitting 
                          ? 'bg-indigo-400 cursor-not-allowed text-white' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                    >
                      {isSubmitting ? 'Sending...' : 'Request Callback'}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};