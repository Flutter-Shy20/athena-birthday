'use client';

import { eventData } from '@/data/eventData';

export default function About() {
  return (
    <section className="py-20 md:py-32 bg-white/40 backdrop-blur-sm relative">
      {/* Decorative element */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-lavender/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center animate-slide-up">
          {/* Decorative icon */}
          <div className="inline-block p-4 bg-gradient-to-br from-rose to-lavender rounded-full mb-8">
            <span className="text-4xl">👶</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
            Celebrating{' '}
            <span className="bg-gradient-to-r from-soft-pink to-lavender bg-clip-text text-transparent">
              One Beautiful Year
            </span>
          </h2>

          {/* Content */}
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light mb-8 whitespace-pre-line">
            {eventData.about}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12">
            <div className="flex flex-col items-center gap-2">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-soft-pink to-rose bg-clip-text text-transparent">
                365
              </div>
              <p className="text-sm md:text-base text-gray-600 font-medium">Days of Joy</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose to-lavender bg-clip-text text-transparent">
                ∞
              </div>
              <p className="text-sm md:text-base text-gray-600 font-medium">Precious Moments</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-lavender to-gold bg-clip-text text-transparent">
                1️⃣
              </div>
              <p className="text-sm md:text-base text-gray-600 font-medium">Forever Special</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}