'use client';

import { timeline } from '@/data/eventData';

export default function Timeline() {
  return (
    <section className="py-20 md:py-32 bg-white/40 backdrop-blur-sm relative">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-lavender/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Event{' '}
            <span className="bg-gradient-to-r from-soft-pink to-lavender bg-clip-text text-transparent">
              Schedule
            </span>
          </h2>
          <p className="text-lg text-gray-600 font-light">A moment-by-moment celebration</p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {timeline.map((event, index) => (
            <div
              key={event.id}
              className="relative flex gap-6 md:gap-12 mb-8 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Timeline dot and line */}
              <div className="flex flex-col items-center">
                {/* Dot */}
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-soft-pink to-rose shadow-glow ring-4 ring-white flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                {/* Connecting line */}
                {index !== timeline.length - 1 && (
                  <div className="w-1 h-16 md:h-20 bg-gradient-to-b from-soft-pink to-lavender opacity-40 mt-2" />
                )}
              </div>

              {/* Event content */}
              <div className="pb-8 md:pb-12 pt-1">
                {/* Time */}
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-lg md:text-xl font-bold text-soft-pink">{event.time}</span>
                  <span className="text-2xl">✨</span>
                </div>

                {/* Card */}
                <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-soft border border-white/50 hover:shadow-soft-lg transition-all duration-300">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 font-light leading-relaxed">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="flex justify-center mt-12">
          <div className="text-3xl animate-pulse-soft">🎂</div>
        </div>
      </div>
    </section>
  );
}