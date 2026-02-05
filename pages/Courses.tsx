import React, { useState } from 'react';
import { Section, FadeIn } from '../components/Section';
import { CourseCard } from '../components/CourseCard';
import { Course } from '../types';

const allCourses: Course[] = [
  {
    id: 'jee-11',
    category: 'JEE',
    title: 'JEE Two Year Program',
    grade: 'Class 11th',
    description: 'Comprehensive 2-year rigorous coaching for JEE Main & Advanced covering Class 11 & 12 syllabus.',
    features: ['Daily Practice Papers', 'All India Test Series', 'Video Solutions'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'jee-12',
    category: 'JEE',
    title: 'JEE One Year Program',
    grade: 'Class 12th',
    description: 'Focused 1-year program to boost rank with fast-track syllabus coverage and revision.',
    features: ['Rank Booster Packages', 'Doubt Removal Sessions', 'Previous Year Analysis'],
    image: 'https://images.unsplash.com/photo-1620912189865-1e8a33da4c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'jee-dropper',
    category: 'JEE',
    title: 'JEE Dropper Batch',
    grade: 'Class 12th Pass',
    description: 'Dedicated batch for droppers with intense focus on problem solving and time management.',
    features: ['Personal Mentorship', 'Daily Mock Tests', 'Strategic Revision'],
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'neet-11',
    category: 'NEET',
    title: 'NEET Two Year Program',
    grade: 'Class 11th',
    description: 'Build strong fundamentals in Biology, Physics and Chemistry for top medical colleges.',
    features: ['NCERT Focused', 'Botany & Zoology Experts', 'Regular Assessments'],
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'neet-12',
    category: 'NEET',
    title: 'NEET One Year Program',
    grade: 'Class 12th',
    description: 'Accelerated learning path for NEET aspirants appearing this year.',
    features: ['High Yield Notes', 'Mock Tests', 'Error Analysis'],
    image: 'https://images.unsplash.com/photo-1576091160550-2187d80a1844?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'found-9',
    category: 'Foundation',
    title: 'Olympiad & NTSE',
    grade: 'Class 9th & 10th',
    description: 'Early start for competitive exams. Focus on NTSE, Olympiads and Board exams.',
    features: ['Mental Ability', 'Advanced Math/Science', 'School Exam Support'],
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cuet',
    category: 'CUET',
    title: 'CUET Crash Course',
    grade: 'Class 12th',
    description: 'Specialized coaching for Common University Entrance Test for Central Universities.',
    features: ['General Test Prep', 'Domain Subjects', 'Language Prep'],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'comm',
    category: 'Commerce',
    title: 'Commerce Professional',
    grade: 'Class 11th & 12th',
    description: 'Coaching for CA Foundation, CS, and CMA along with board preparations.',
    features: ['Accounts & Economics', 'Business Studies', 'Maths Stats'],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const Courses: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'JEE' | 'NEET' | 'Foundation' | 'CUET'>('All');

  const filteredCourses = activeTab === 'All' 
    ? allCourses 
    : allCourses.filter(c => c.category === activeTab);

  return (
    <>
      <div className="bg-slate-900 pt-36 pb-24 px-4 md:px-8 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Courses</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
            Meticulously designed curriculums to ensure your success in competitive examinations. Choose the path that leads to your dreams.
          </p>
        </div>
      </div>

      <Section className="bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {['All', 'JEE', 'NEET', 'Foundation', 'CUET'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-slate-900 text-white shadow-xl scale-105' 
                    : 'bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <FadeIn key={course.id}>
                <CourseCard course={course} />
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
};