// FIX: Add import for React to resolve 'Cannot find namespace "React"' error.
import React from 'react';

export interface Service {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

export interface Founder {
  name: string;
  title: string;
  image: string;
  bio: string;
  phone: string;
  email: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}
