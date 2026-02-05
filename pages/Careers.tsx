import React, { useState } from 'react';
import { Section, FadeIn } from '../components/Section';
import { submitToGoogleSheet } from '../utils/formSubmission';

export const Careers: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Note: File uploads are typically filtered out by this utility 
    // unless the Apps Script specifically handles Blobs. 
    // This setup will send the filename.
    const success = await submitToGoogleSheet(formData, "Careers Application");

    if (success) {
      alert("Application Submitted! We will review your profile.");
      form.reset();
    } else {
      alert("Something went wrong. Please try again later.");
    }
    
    setIsSubmitting(false);
  };

  return (
    <>
      <div className="bg-slate-900 pt-32 pb-16 px-4 md:px-8 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Join Our Team</h1>
        <p className="text-slate-400">We are looking for passionate educators to shape the future.</p>
      </div>

      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="bg-indigo-600 p-6 text-white text-center">
              <h2 className="text-2xl font-bold">Teacher Enquiry Form</h2>
              <p className="opacity-80 text-sm mt-1">Submit your details to apply for a faculty position</p>
            </div>
            
            <form className="p-8 md:p-12 space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input type="text" name="full_name" required minLength={3} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 outline-none" placeholder="Dr. A.P. Singh" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Subject Specialization</label>
                  <select name="subject" required className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 outline-none bg-white">
                    <option value="">Select Subject</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Biology">Biology</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Qualification</label>
                  <input type="text" name="qualification" required className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 outline-none" placeholder="M.Sc / Ph.D / B.Tech" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Experience (Years)</label>
                  <input type="number" name="experience" required min="0" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 outline-none" placeholder="5" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Upload Resume (PDF)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer relative">
                  <p className="text-slate-500 text-sm">Click to upload or drag and drop</p>
                  <input type="file" name="resume" required accept=".pdf,.doc,.docx" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full font-bold py-4 rounded-lg transition-colors ${
                  isSubmitting
                    ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </FadeIn>
        </div>
      </Section>
    </>
  );
};