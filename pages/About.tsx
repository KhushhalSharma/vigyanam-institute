import React from 'react';
import { Section, FadeIn } from '../components/Section';
import { Target, Users, BookOpen, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <>
      <div className="relative py-40 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80" className="w-full h-full object-cover" alt="Library" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">About Vigyanam</h1>
          <div className="w-24 h-1 bg-indigo-500 mx-auto mb-8"></div>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            Founded in 2010 with a vision to revolutionize competitive exam preparation, Vigyanam Institute has been the stepping stone for thousands of students realizing their dreams of entering IITs, NITs, and AIIMS.
          </p>
        </div>
      </div>

      <Section>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn className="relative">
             <div className="absolute inset-0 bg-indigo-600 rounded-2xl transform translate-x-4 translate-y-4"></div>
             <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Director" className="rounded-2xl shadow-2xl relative z-10 w-full" />
             <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs border border-slate-100 hidden md:block">
               <p className="font-bold text-2xl text-indigo-600">15+</p>
               <p className="text-slate-600 text-sm uppercase tracking-wide font-bold">Years of Excellence</p>
             </div>
          </FadeIn>
          <FadeIn delay={0.2} className="space-y-8">
            <h2 className="text-4xl font-bold text-slate-900">Director's Message</h2>
            <blockquote className="text-slate-600 leading-relaxed text-lg italic border-l-4 border-indigo-500 pl-6">
              "Education is not just about learning facts, but training the mind to think. At Vigyanam, we believe in nurturing the innate potential of every student. Our rigorous curriculum, combined with a compassionate teaching approach, ensures that students not only crack exams but also develop a love for learning."
            </blockquote>
            <div className="pt-4">
              <p className="font-bold text-xl text-slate-900">Dr. Rajesh Sharma</p>
              <p className="text-indigo-600 font-medium">Founder & Director, Vigyanam Institute</p>
              <p className="text-slate-500 text-sm mt-1">Ph.D in Physics, Ex-IIT Delhi Faculty</p>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900">Our Core Values</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">The pillars that uphold our commitment to quality education.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: "Excellence", desc: "Uncompromising quality in teaching standards and study materials." },
              { icon: Users, title: "Student Centric", desc: "Tailoring our approach to meet individual student needs." },
              { icon: BookOpen, title: "Integrity", desc: "Maintaining transparency and honesty in all our operations." },
              { icon: Award, title: "Innovation", desc: "Adopting the latest technology to enhance the learning experience." }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-slate-100 text-center group">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-900 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
};