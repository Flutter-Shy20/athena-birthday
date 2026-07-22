'use client';

import { eventData } from '@/data/eventData';

export default function EventDetails() {
  const details = [
    {
      icon: '📅',
      label: 'Date',
      value: eventData.eventDate,
    },
    {
      icon: '⏰',
      label: 'Time',
      value: eventData.eventTime,
    },
    {
      icon: '📍',
      label: 'Venue',
      value: eventData.eventLocation,
    },
    {
      icon: '👗',
      label: 'Dress Code',
      value: eventData.dresscode,
    },
    {
      icon: '🌸',
      label: 'Theme',
      value: eventData.theme,
    },
    {
      icon: '📬',
      label: 'Address',
      value: eventData.eventAddress,
    },
  ];

  return (
    <section id="details" className="py-20 md:py-32 relative">
      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Event{' '}
            <span className="bg-gradient-to-r from-soft-pink to-lavender bg-clip-text text-transparent">
              Details
            </span>
          </h2>
          <p className="text-lg text-gray-600 font-light">Everything you need to know</p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {details.map((detail, index) => (
            <div
              key={index}
              className="group bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-soft hover:shadow-soft-lg border border-white/50 transition-all duration-300 hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-4xl mb-4 group-hover:animate-float">{detail.icon}</div>

              {/* Label */}
              <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-2">
                {detail.label}
              </p>

              {/* Value */}
              <p className="text-lg font-semibold text-gray-800 leading-relaxed">
                {detail.value}
              </p>
            </div>
          ))}
        </div>

        {/* Important Note */}
        <div className="mt-16 max-w-2xl mx-auto bg-gradient-to-r from-lavender/30 to-rose/30 rounded-2xl p-8 border border-lavender/50 backdrop-blur-sm">
          <p className="text-center text-gray-700 font-light leading-relaxed">
            <span className="font-semibold">Please RSVP by September 7th</span> so we can prepare the perfect celebration for {eventData.childName}. Your presence means the world to us! ✨
          </p>
        </div>
      </div>
    </section>
  );
}