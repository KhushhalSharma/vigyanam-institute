import React, { useState } from 'react';
import { Section, FadeIn } from '../components/Section';
import { ArrowRight, Trophy, Users, BookOpen, Star, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { submitToGoogleSheet } from '../utils/formSubmission';

export const Home: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const success = await submitToGoogleSheet(formData, "Home Page Hero");
    
    if (success) {
      alert("Enquiry Sent Successfully! We will contact you soon.");
      form.reset();
    } else {
      alert("Something went wrong. Please try again later.");
    }
    
    setIsSubmitting(false);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/50 to-slate-900"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center md:text-left flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-3/5 space-y-8">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-medium border border-indigo-500/30">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                Admissions Open for 2026-27
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
                Shape Your Future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Excellence</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.5}>
              <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed">
                Premium coaching for JEE, NEET, and Foundation. We build authority, create trust, and deliver results through personalized learning.
              </p>
            </FadeIn>
            <FadeIn delay={0.7} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/courses" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2">
                Explore Courses <ArrowRight size={20} />
              </Link>
              <Link to="/admissions" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold transition-all flex items-center justify-center">
                Book a Demo
              </Link>
            </FadeIn>
          </div>
          
          {/* Hero Floating Form - Desktop Only */}
          <div className="hidden md:block md:w-2/5">
             <FadeIn delay={0.9}>
               <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-2xl">
                 <h3 className="text-2xl font-bold text-white mb-6">Start Your Journey</h3>
                 <form className="space-y-4" onSubmit={handleSubmit}>
                   <input 
                     type="text" 
                     name="full_name"
                     placeholder="Full Name" 
                     required 
                     minLength={3}
                     className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-400 px-4 py-3 rounded-xl outline-none focus:border-indigo-500 focus:bg-white/20 transition-all" 
                   />
                   <input 
                     type="email" 
                     name="email"
                     placeholder="Email Address" 
                     required 
                     className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-400 px-4 py-3 rounded-xl outline-none focus:border-indigo-500 focus:bg-white/20 transition-all" 
                   />
                   <input 
                     type="tel" 
                     name="phone"
                     placeholder="Phone Number" 
                     required 
                     pattern="[0-9]{10}"
                     title="Please enter a valid 10 digit mobile number"
                     className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-400 px-4 py-3 rounded-xl outline-none focus:border-indigo-500 focus:bg-white/20 transition-all" 
                   />
                   <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full font-bold py-3.5 rounded-xl transition-colors ${
                      isSubmitting 
                        ? 'bg-slate-400 text-slate-800 cursor-not-allowed' 
                        : 'bg-white text-slate-900 hover:bg-slate-200'
                    }`}
                   >
                     {isSubmitting ? 'Sending...' : 'Get Started Free'}
                   </button>
                 </form>
               </div>
             </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
            {[
              { label: 'Students Enrolled', value: '5000+', icon: Users },
              { label: 'Expert Faculty', value: '50+', icon: Trophy },
              { label: 'Selections', value: '1200+', icon: Star },
              { label: 'Years of Trust', value: '15+', icon: BookOpen },
            ].map((stat, idx) => (
              <div key={idx} className="p-4">
                <stat.icon className="w-8 h-8 mx-auto text-indigo-600 mb-3" />
                <h3 className="text-3xl font-extrabold text-slate-900 mb-1">{stat.value}</h3>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <Section className="bg-slate-50">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Why Vigyanam Institute</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Redefining Education with Innovation</h3>
          <p className="text-slate-600 text-lg">We don't just teach; we mentor, guide, and inspire students to reach their full potential through a scientifically designed curriculum.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
           {[
             { title: "Expert Faculty", desc: "Learn from IITians and Medicos who have been there and done that." },
             { title: "Personalized Attention", desc: "Small batch sizes ensure every student gets the focus they deserve." },
             { title: "Modern Infrastructure", desc: "Smart classrooms and labs equipped with the latest technology." },
             { title: "Doubt Clearing", desc: "24/7 doubt resolution support via our dedicated app and mentors." },
             { title: "Performance Analysis", desc: "Regular AI-driven analysis of test scores to identify weak areas." },
             { title: "Study Material", desc: "Curated comprehensive study material updated with latest exam patterns." }
           ].map((item, idx) => (
             <FadeIn key={idx} delay={idx * 0.1} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow">
               <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                 <CheckCircle2 size={24} />
               </div>
               <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
               <p className="text-slate-600 leading-relaxed">{item.desc}</p>
             </FadeIn>
           ))}
        </div>
      </Section>

      {/* Programs Preview */}
      <Section className="bg-white">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Premium Programs</h2>
            <p className="text-slate-600 text-lg">Tailored courses designed for specific exam goals and age groups.</p>
          </div>
          <Link to="/courses" className="hidden md:flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700">
            View All Courses <ChevronRight size={20} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            { title: "JEE Advanced", img: "https://images.unsplash.com/photo-1620912189865-1e8a33da4c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Engineering" },
            { title: "NEET Medical", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Medical" },
            { title: "Foundation", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", tag: "Class 8-10" },
          ].map((course, idx) => (
            <Link key={idx} to="/courses" className="group relative rounded-2xl overflow-hidden aspect-[4/3] block">
              <img src={course.img} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="text-xs font-bold bg-indigo-600 text-white px-3 py-1 rounded-full mb-3 inline-block">{course.tag}</span>
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-between">
                  {course.title}
                  <ArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
           <Link to="/courses" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700">
            View All Courses <ChevronRight size={20} />
          </Link>
        </div>
      </Section>
    </>
  );
};