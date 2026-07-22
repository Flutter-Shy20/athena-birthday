'use client';

import Image from 'next/image';
import Countdown from './Countdown';
import { eventData } from '@/data/eventData';

interface HeroProps {
  onRsvpClick: () => void;
}

export default function Hero({ onRsvpClick }: HeroProps) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden pt-20">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose opacity-30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-lavender opacity-20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col justify-center gap-6 md:gap-8 animate-slide-up">
            {/* Title */}
            <div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
                <span className="bg-gradient-to-r from-soft-pink via-rose to-lavender bg-clip-text text-transparent">
                  {eventData.eventTitle}
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                {eventData.subtitle}
              </p>
            </div>

            {/* Event Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-1">📅</span>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Date</p>
                  <p className="text-gray-800 font-semibold">{eventData.eventDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-1">⏰</span>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Time</p>
                  <p className="text-gray-800 font-semibold">{eventData.eventTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 md:col-span-2">
                <span className="text-2xl mt-1">📍</span>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Venue</p>
                  <p className="text-gray-800 font-semibold">{eventData.eventLocation}</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onRsvpClick}
                className="px-8 py-4 bg-gradient-to-r from-soft-pink to-rose text-white font-semibold rounded-full shadow-soft hover:shadow-soft-lg transform hover:scale-105 transition-all duration-300 text-center"
              >
                RSVP Now
              </button>
              <a
                href="#details"
                className="px-8 py-4 bg-white/80 text-gray-700 font-semibold rounded-full shadow-soft hover:shadow-soft-lg backdrop-blur-sm border border-white/50 hover:bg-white transition-all duration-300 text-center"
              >
                Learn More
              </a>
            </div>

            {/* Countdown */}
            <Countdown targetDate="2024-09-14T14:00:00" />
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full min-h-96 lg:min-h-screen flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-lavender to-rose rounded-3xl opacity-40 blur-2xl -z-10" />
            <div className="relative w-full h-full max-h-96 md:max-h-full lg:max-h-screen rounded-3xl overflow-hidden shadow-soft-lg border border-white/30 animate-fade-in">
              <Image
                src={eventData.heroImage}
                alt={eventData.childName}
                fill
                priority
                className="object-cover"
              />
              {/* Floating accent */}
              <div className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-gold to-soft-pink rounded-full opacity-80 shadow-glow animate-float flex items-center justify-center">
                <span className="text-2xl md:text-3xl">✨</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}