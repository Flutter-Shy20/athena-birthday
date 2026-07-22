'use client';

import { contactInfo, socialLinks, thankYouMessage } from '@/data/eventData';

export default function Footer() {
  return (
    <footer className="bg-white/40 backdrop-blur-sm border-t border-white/50 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-lavender/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-12 pb-12 border-b border-white/50">
          {/* Thank You Message */}
          <div className="col-span-1 md:col-span-3 text-center mb-8">
            <div className="inline-block p-3 bg-gradient-to-br from-rose to-lavender rounded-full mb-4">
              <span className="text-3xl">💕</span>
            </div>
            <p className="text-lg md:text-xl text-gray-700 font-light leading-relaxed max-w-2xl mx-auto">
              {thankYouMessage}
            </p>
          </div>

          {/* Contact Information */}
          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold text-gray-600 uppercase tracking-widest mb-4">
              Contact Info
            </h4>
            <div className="space-y-3">
              <p className="text-gray-700 font-light flex items-center gap-2 justify-center md:justify-start">
                <span>✉️</span>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-soft-pink transition-colors duration-300"
                >
                  {contactInfo.email}
                </a>
              </p>
              <p className="text-gray-700 font-light flex items-center gap-2 justify-center md:justify-start">
                <span>📱</span>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="hover:text-soft-pink transition-colors duration-300"
                >
                  {contactInfo.phone}
                </a>
              </p>
              <p className="text-gray-700 font-light flex items-center gap-2 justify-center md:justify-start">
                <span>📍</span>
                <span>{contactInfo.address}</span>
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center">
            <h4 className="text-sm font-bold text-gray-600 uppercase tracking-widest mb-4">
              Follow Us
            </h4>
            <div className="flex justify-center gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white/70 backdrop-blur-sm border border-white/50 flex items-center justify-center text-xl hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300 group"
                  title={link.name}
                >
                  <span className="group-hover:scale-125 transition-transform duration-300">
                    {link.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-right">
            <h4 className="text-sm font-bold text-gray-600 uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <div className="space-y-2">
              <a
                href="#details"
                className="block text-gray-700 font-light hover:text-soft-pink transition-colors duration-300"
              >
                Event Details
              </a>
              <a
                href="#details"
                className="block text-gray-700 font-light hover:text-soft-pink transition-colors duration-300"
              >
                Schedule
              </a>
              <a
                href="#gallery"
                className="block text-gray-700 font-light hover:text-soft-pink transition-colors duration-300"
              >
                Gallery
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-sm text-gray-600 font-light">
            © 2024 Athena's First Birthday Celebration. Created with{' '}
            <span className="text-soft-pink">💕</span>
          </p>
          <div className="text-sm text-gray-600 font-light flex items-center gap-2">
            <span className="text-lg">✨</span>
            <span>Made with Next.js & Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}