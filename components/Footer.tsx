import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <GraduationCap className="text-indigo-400" size={32} />
              <span className="text-2xl font-bold">Vigyanam Institute</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Empowering students to achieve their academic dreams through world-class coaching for JEE, NEET, and Foundation courses.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Courses', 'Admissions', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '')}`} className="hover:text-indigo-400 transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Our Courses</h3>
            <ul className="space-y-4">
              {['JEE Main & Advanced', 'NEET Medical', 'Foundation (8th-10th)', 'CUET Prep', 'Commerce'].map((item) => (
                <li key={item}>
                  <Link to="/courses" className="hover:text-indigo-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-indigo-500 shrink-0 mt-1" size={20} />
                <span>Near Peer Baba Dhand Road, Fatehpur, Pundri</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-indigo-500 shrink-0" size={20} />
                <span>+91 92532 51844</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-indigo-500 shrink-0" size={20} />
                <span>vigyanaminstitute2026@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© {new Date().getFullYear()} Vigyanam Institute. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};