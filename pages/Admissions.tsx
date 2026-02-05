import React, { useState } from 'react';
import { Section, FadeIn } from '../components/Section';
import { Phone, Clock, Mail } from 'lucide-react';
import { submitToGoogleSheet } from '../utils/formSubmission';

export const Admissions: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const success = await submitToGoogleSheet(formData, "Admissions Application");

    if (success) {
      alert("Application Submitted Successfully! We will review your profile and contact you.");
      form.reset();
    } else {
      alert("Something went wrong. Please try again later.");
    }

    setIsSubmitting(false);
  };

  return (
    <>
      <div className="bg-slate-900 pt-32 pb-16 px-4 md:px-8 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Admissions Open</h1>
        <p className="text-slate-400">Join the league of toppers today.</p>
      </div>

      <Section className="bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12">
          {/* Info Side */}
          <div className="md:w-1/3 space-y-8">
            <FadeIn>
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Admission Process</h3>
                <ol className="space-y-4 text-sm text-slate-700">
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">1</span>
                    <span>Fill the online application form.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">2</span>
                    <span>Attend the counseling session or scholarship test.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0">3</span>
                    <span>Complete fee payment and documentation.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-xs shrink-0">4</span>
                    <span>Start your classes!</span>
                  </li>
                </ol>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-slate-900 text-white p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-2">Need Help?</h3>
                <p className="text-slate-400 text-sm mb-4">Our admission counselors are here to guide you.</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                     <Phone size={18} className="text-indigo-400" />
                     <span className="text-lg font-bold text-indigo-400">+91 92532 51844</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <Clock size={18} className="text-indigo-400" />
                     <span className="text-sm text-slate-400">Monday - Saturday, 9am - 7pm</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Form Side */}
          <div className="md:w-2/3">
            <FadeIn delay={0.3} className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 border-b pb-4">Application Form 2026-27</h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Student Name</label>
                    <input type="text" name="student_name" required minLength={3} className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Parent Name</label>
                    <input type="text" name="parent_name" required minLength={3} className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all" placeholder="Jane Doe" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                    <input type="tel" name="phone" required pattern="[0-9]{10}" title="10 digit mobile number" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all" placeholder="+91 90000 00000" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input type="email" name="email" required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all" placeholder="email@example.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Course Interested</label>
                    <select name="course" required defaultValue="" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-slate-600">
                      <option value="" disabled>Select Course</option>
                      <option value="jee">JEE Main & Adv</option>
                      <option value="neet">NEET</option>
                      <option value="foundation">Foundation</option>
                      <option value="cuet">CUET</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Current Class</label>
                    <select name="class" required defaultValue="" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-slate-600">
                      <option value="" disabled>Select Class</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                      <option value="11">Class 11</option>
                      <option value="12">Class 12</option>
                      <option value="12pass">Class 12 Pass</option>
                    </select>
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-semibold text-slate-700 mb-2">Your Message / Query</label>
                   <textarea name="message" rows={4} className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all" placeholder="Any specific requirements..."></textarea>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="terms" required className="rounded text-indigo-600 focus:ring-indigo-500" />
                  <label htmlFor="terms" className="text-sm text-slate-600">I agree to receive communications about admission.</label>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`w-full font-bold py-4 rounded-xl transition-all shadow-lg ${
                    isSubmitting
                      ? 'bg-indigo-400 cursor-not-allowed text-white'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-500/30'
                  }`}
                >
                  {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </Section>
    </>
  );
};