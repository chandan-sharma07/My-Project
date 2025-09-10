import React, { useState, useEffect } from 'react';
import { IoIosCloseCircleOutline } from "react-icons/io";

const Popup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Show after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000); // 30 seconds
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open WhatsApp with pre-filled message
    const message = `Hi, I'm interested in your services! My name is ${name} and I want to discuss about my business/website needs.`;
    window.open(`https://wa.me/916205525758?text=${encodeURIComponent(message)}`, '_blank');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/30"
        onClick={() => setIsVisible(false)}
      ></div>
      
      {/* Popup Card */}
      <div className="relative w-full max-w-md bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl overflow-hidden shadow-xl border border-blue-700">
        {/* Close Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-3 text-red-400 hover:text-red-300 transition-colors"
        >
          <IoIosCloseCircleOutline className="h-6 w-6"/>
        </button>
        
        <div className="p-6 text-center">
          
          {/* Heading */}
          <h3 className="text-2xl font-bold text-black mb-2">Turn Your Business Dreams Into Reality</h3>
          <p className="text-gray-300 text-sm mb-4">
            Need a professional website? Have a business idea? Let's discuss how we can help you grow online!
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-3">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3 text-black font-medium hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg"
            >
              Get Free Consultation
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </form>
          
          <p className="mt-3 text-xs text-gray-400">
            We'll help you build the perfect website for your business needs
          </p>
        </div>
      </div>
    </div>
  );
};

export default Popup;