'use client';

import { useState } from 'react';

interface FormData {
  name: string;
  phone: string;
  guests: string;
}

interface RsvpProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Rsvp({ isOpen, onClose }: RsvpProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    guests: '1',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', guests: '1' });
      onClose();
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-slide-up">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-soft-lg max-w-md w-full border border-white/50">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-8 h-8 text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>

          {/* Content */}
          <div className="p-8 md:p-12">
            {!submitted ? (
              <>
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    RSVP Now
                  </h2>
                  <p className="text-gray-600 font-light">
                    Join us in celebrating Athena's first birthday!
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-transparent placeholder-gray-400 transition-all duration-300"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-transparent placeholder-gray-400 transition-all duration-300"
                    />
                  </div>

                  {/* Guests Select */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                      Number of Guests *
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-soft-pink focus:border-transparent transition-all duration-300 appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-soft-pink to-rose text-white font-bold rounded-xl shadow-soft hover:shadow-soft-lg transform hover:scale-105 transition-all duration-300 mt-8 uppercase tracking-wider"
                  >
                    Confirm RSVP
                  </button>

                  {/* Note */}
                  <p className="text-xs text-gray-500 text-center pt-2">
                    We'll send you a confirmation email shortly.
                  </p>
                </form>
              </>
            ) : (
              <>
                {/* Success Message */}
                <div className="text-center py-12">
                  <div className="inline-block p-4 bg-gradient-to-br from-rose to-lavender rounded-full mb-6 animate-bounce">
                    <span className="text-4xl">✨</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Your RSVP has been received. We can't wait to celebrate with you and Athena!
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}