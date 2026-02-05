export interface Course {
  id: string;
  category: 'JEE' | 'NEET' | 'Foundation' | 'CUET' | 'Commerce';
  title: string;
  grade: string;
  description: string;
  features: string[];
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface NavItem {
  label: string;
  path: string;
  dropdown?: NavItem[];
}