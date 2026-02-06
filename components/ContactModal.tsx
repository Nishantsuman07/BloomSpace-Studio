
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './icons';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setError('');
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  const validateForm = () => {
      if (!formData.name || !formData.email || !formData.message) {
          setError('Name, email, and message are required.');
          return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
          setError('Please enter a valid email address.');
          return false;
      }
      setError('');
      return true;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    console.log('Form Submitted:', formData);
    // Here you would typically send the data to a server, email service, or Google Sheet.
    // For this example, we just log it and show a success message.
    setIsSubmitted(true);
    setTimeout(onClose, 3000); // Close modal after 3 seconds
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'scaleUp 0.3s forwards' }}
      >
        <div className="p-6 sm:p-8 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition">
            <CloseIcon className="w-6 h-6" />
          </button>
          
          {isSubmitted ? (
            <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-4 text-2xl font-serif font-semibold text-text-dark">Thank You!</h3>
                <p className="mt-2 text-text-light font-sans">Your message has been sent. We'll be in touch soon.</p>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-serif font-bold text-brand-green mb-2">Get in Touch</h2>
              <p className="text-text-light font-sans mb-6">Let's create something beautiful together. Fill out the form below.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="sr-only">Name</label>
                  <input type="text" name="name" id="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-brand-gray rounded-lg border-transparent focus:border-brand-green focus:ring-brand-green transition" />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email</label>
                  <input type="email" name="email" id="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-brand-gray rounded-lg border-transparent focus:border-brand-green focus:ring-brand-green transition" />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">Phone (Optional)</label>
                  <input type="tel" name="phone" id="phone" placeholder="Your Phone (Optional)" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-brand-gray rounded-lg border-transparent focus:border-brand-green focus:ring-brand-green transition" />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Message</label>
                  <textarea name="message" id="message" rows={4} placeholder="Tell us about your project..." value={formData.message} onChange={handleChange} required className="w-full px-4 py-3 bg-brand-gray rounded-lg border-transparent focus:border-brand-green focus:ring-brand-green transition"></textarea>
                </div>
                {error && <p className="text-red-500 text-sm font-sans">{error}</p>}
                <div>
                  <button type="submit" className="w-full bg-brand-green text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-green-light transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green">
                    Send Message
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
      <style>{`
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
            animation: scaleUp 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default ContactModal;
