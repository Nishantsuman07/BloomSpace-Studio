
import React, { useState } from 'react';
import Header from './components/Header';
import ContactModal from './components/ContactModal';
import Chatbot from './components/Chatbot';
import { FOUNDERS, SERVICES, TESTIMONIALS } from './constants';
import { PhoneIcon, EmailIcon } from './components/icons';

// Placeholder images for portfolio
const portfolioImages = [
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1613553429205-16819a55f866?q=80&w=2574&auto=format&fit=crop",
];


const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-white text-text-dark font-sans antialiased">
      <Header onContactClick={() => setIsModalOpen(true)} />
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Chatbot />

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2580&auto=format&fit=crop')" }}>
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 p-6 text-white">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight">Designing Spaces, Inspiring Life.</h1>
            <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto font-light">BloomSpace Studio translates your vision into stunning architectural concepts through creative planning and immersive visualization.</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-10 bg-white text-brand-green px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-gray transition-all duration-300 transform hover:scale-105"
            >
              Start Your Project
            </button>
          </div>
        </section>

        {/* Vision Section */}
        <section id="vision" className="py-20 md:py-32 bg-brand-gray">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green">Our Vision</h2>
            <p className="mt-6 text-lg text-text-light max-w-3xl mx-auto">We believe that great design has the power to shape experiences and enhance lives. Our mission is to create spaces that are not only visually captivating but also deeply personal and functional, crafting environments where people can thrive.</p>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-28">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green">What We Do</h2>
              <p className="mt-4 text-lg text-text-light max-w-2xl mx-auto">We are a design-focused studio, specializing in the art of architectural imagination.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-10">
              {SERVICES.map((service) => (
                <div key={service.title} className="text-center p-8 bg-white rounded-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-gray-100">
                  <div className="inline-block p-4 bg-brand-gray rounded-full mb-6">
                    <service.icon className="w-10 h-10 text-brand-green" />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-text-dark mb-3">{service.title}</h3>
                  <p className="text-text-light leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Portfolio Section */}
        <section id="portfolio" className="py-20 md:py-28 bg-brand-gray">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green">Our Work</h2>
                    <p className="mt-4 text-lg text-text-light max-w-2xl mx-auto">A glimpse into the worlds we've imagined and visualized.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolioImages.map((src, index) => (
                        <div key={index} className="group overflow-hidden rounded-lg shadow-lg">
                            <img src={src} alt={`Portfolio image ${index + 1}`} className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out" />
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Leadership Section */}
        <section id="leadership" className="py-20 md:py-28">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green">Meet the Founders</h2>
              <p className="mt-4 text-lg text-text-light max-w-2xl mx-auto">The creative minds behind BloomSpace Studio.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {FOUNDERS.map((founder) => (
                <div key={founder.name} className="flex flex-col md:flex-row items-center text-center md:text-left gap-8">
                  <img src={founder.image} alt={founder.name} className="w-48 h-48 rounded-full object-cover object-center flex-shrink-0 shadow-lg border-4 border-white" />
                  <div>
                    <h3 className="text-3xl font-serif font-bold text-text-dark">{founder.name}</h3>
                    <p className="text-brand-green font-semibold mt-1 mb-3">{founder.title}</p>
                    <p className="text-text-light leading-relaxed">{founder.bio}</p>
                    <div className="mt-4 flex justify-center md:justify-start items-center space-x-4">
                      <a href={`tel:${founder.phone}`} className="text-text-light hover:text-brand-green transition-colors"><PhoneIcon className="w-5 h-5"/></a>
                      <a href={`mailto:${founder.email}`} className="text-text-light hover:text-brand-green transition-colors"><EmailIcon className="w-5 h-5"/></a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 md:py-28 bg-brand-green text-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold">What Our Clients Say</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-10">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="bg-brand-green-light p-8 rounded-lg">
                  <p className="text-lg italic font-light">"{t.quote}"</p>
                  <p className="mt-6 font-bold font-sans">{t.author}</p>
                  <p className="text-sm opacity-80">{t.company}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Footer */}
        <footer id="contact" className="bg-text-dark text-white py-20">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-serif font-bold">Let's Build Your Dream Space</h2>
                <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">Ready to start a conversation? We're here to listen and bring your ideas to life.</p>
                <div className="mt-8 flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-lg">
                   <div className="flex items-center space-x-2">
                     <EmailIcon className="w-5 h-5 text-gray-400"/>
                     <a href="mailto:studiobloomspace@gmail.com" className="hover:text-gray-300 transition">studiobloomspace@gmail.com</a>
                   </div>
                   <div className="flex items-center space-x-2">
                     <PhoneIcon className="w-5 h-5 text-gray-400"/>
                     <a href="tel:9508608513" className="hover:text-gray-300 transition">9508608513</a>
                   </div>
                </div>
                 <button
                    onClick={() => setIsModalOpen(true)}
                    className="mt-10 bg-brand-green text-white px-8 py-3 rounded-full font-bold hover:bg-brand-green-light transition-all duration-300 transform hover:scale-105 border border-white/50"
                  >
                    Contact Us Today
                  </button>
                  <div className="mt-16 border-t border-gray-700 pt-8">
                     <p className="text-gray-400">&copy; {new Date().getFullYear()} BloomSpace Studio. All Rights Reserved.</p>
                  </div>
            </div>
        </footer>

      </main>
    </div>
  );
};

export default App;
