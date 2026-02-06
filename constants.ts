
import { Service, Founder, Testimonial } from './types';
import { PlanningIcon, VisualizationIcon, VideoIcon } from './components/icons';

export const NAV_LINKS = [
  { name: 'Vision', href: '#vision' },
  { name: 'Services', href: '#services' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Contact', href: '#contact' },
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Nishant Suman',
    title: 'Founder & Tech Visionary',
    image: 'https://i.ibb.co/L5T1bF4/IMG-20240529-WA0004-removebg-preview.png',
    bio: 'With a foundation in Computer Science from the prestigious Delhi Technological University, Nishant is the technological visionary behind BloomSpace Studio. He masterfully blends cutting-edge 3D visualization and immersive technologies with architectural principles, transforming conceptual designs into breathtaking digital realities. His passion lies in pushing the boundaries of how we perceive and interact with space before a single brick is laid.',
    phone: '9508608513',
    email: 'sumannishant2003@gmail.com',
  },
  {
    name: 'Anshika Jaiswal',
    title: 'Co-founder & Creative Director',
    image: 'https://ik.imagekit.io/NishantSuman/Untitled%20design%20(3).png?updatedAt=1761317901885',
    bio: 'Anshika, a graduate of the esteemed Bachelor of Architecture program at IGDTUW, Delhi, is the creative soul of BloomSpace Studio. Her design philosophy is rooted in a deep understanding of human-centric spaces, where form and function coalesce to create harmony and inspiration. She possesses a keen eye for detail and an innate ability to translate client dreams into elegant, tangible blueprints for living.',
    phone: '9931151079',
    email: 'anshikajaiswal09@gmail.com',
  },
];

export const SERVICES: Service[] = [
  {
    icon: PlanningIcon,
    title: 'Interior & Exterior Planning',
    description: 'We craft bespoke design strategies that harmonize aesthetics with functionality, creating spaces that are both beautiful and livable.',
  },
  {
    icon: VisualizationIcon,
    title: '2D & 3D Visualization',
    description: 'Using state-of-the-art software, we bring your vision to life with stunningly realistic 2D plans and 3D models.',
  },
  {
    icon: VideoIcon,
    title: 'Immersive 3D Experiences',
    description: 'Step inside your future space with our cinematic 3D video walkthroughs, offering an unparalleled sense of presence and scale.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'BloomSpace Studio turned our vague ideas into a concrete and beautiful reality. Their 3D visualizations were a game-changer for our project.',
    author: 'Aarav Sharma',
    company: 'Director, UrbanNest Developers',
  },
  {
    quote: 'The level of detail and creativity is unparalleled. Anshika and Nishant are a powerhouse team that delivers beyond expectations.',
    author: 'Priya Mehta',
    company: 'Homeowner',
  },
  {
    quote: 'Their process is seamless and highly collaborative. We felt heard and understood every step of the way. Highly recommended!',
    author: 'Rohan Gupta',
    company: 'Founder, The Lotus Cafe',
  },
];