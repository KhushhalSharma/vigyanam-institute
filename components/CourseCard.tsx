import React from 'react';
import { Course } from '../types';
import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col h-full overflow-hidden"
    >
      <div className="h-56 overflow-hidden relative">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60"></div>
        <div className="absolute bottom-4 left-4">
           <span className="bg-white/90 backdrop-blur-sm text-indigo-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
             {course.category}
           </span>
        </div>
      </div>
      
      <div className="p-8 flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="text-2xl font-bold text-slate-900 mb-1 leading-tight group-hover:text-indigo-700 transition-colors">{course.title}</h3>
          <p className="text-sm font-medium text-slate-500">{course.grade}</p>
        </div>
        
        <p className="text-slate-600 mb-6 leading-relaxed flex-1 border-b border-slate-100 pb-6">
          {course.description}
        </p>
        
        <div className="space-y-3 mb-8">
          {course.features.slice(0, 3).map((feature, idx) => (
            <div key={idx} className="flex items-center text-sm text-slate-700">
              <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mr-3 shrink-0">
                <Check size={12} strokeWidth={3} />
              </span>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <Link 
          to="/admissions" 
          className="w-full py-3.5 border border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn"
        >
          View Details
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};