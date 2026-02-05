import React from 'react';
import { Section, FadeIn } from '../components/Section';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <>
      <div className="bg-slate-900 pt-32 pb-16 px-4 md:px-8 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-slate-400">We are always here to help you.</p>
      </div>

      <Section className="bg-slate-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          
          <div className="space-y-8">
            <FadeIn>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Get in Touch</h2>
              <p className="text-slate-600 mb-8">
                Have questions about our courses, fees, or admission process? Reach out to us directly or visit our center.
              </p>
            </FadeIn>

            <div className="grid gap-6">
              {[
                { icon: MapPin, title: "Our Location", text: "Near Peer Baba Dhand Road, Fatehpur, Pundri" },
                { icon: Phone, title: "Phone Number", text: "+91 92532 51844" },
                { icon: Mail, title: "Email Address", text: "vigyanaminstitute2026@gmail.com" },
                { icon: Clock, title: "Office Hours", text: "Mon - Sat: 9:00 AM - 7:00 PM" },
              ].map((item, idx) => (
                <FadeIn key={idx} delay={idx * 0.1} className="flex items-start bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <item.icon size={20} />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600 text-sm mt-1">{item.text}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3449.695886475753!2d76.54964655!3d29.7562885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390e6e7371555555%3A0x5555555555555555!2sPundri%2C%20Haryana!5e0!3m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
          </div>

        </div>
      </Section>
    </>
  );
};