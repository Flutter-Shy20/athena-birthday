'use client';

import Image from 'next/image';
import { gallery } from '@/data/eventData';
import { useState } from 'react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-20 md:py-32 relative">
      {/* Decorative element */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Photo{' '}
            <span className="bg-gradient-to-r from-soft-pink to-lavender bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <p className="text-lg text-gray-600 font-light">Precious moments captured</p>
        </div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
          {gallery.map((image, index) => (
            <div
              key={image.id}
              className="group relative h-72 rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300 cursor-pointer animate-slide-up hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setSelectedImage(image.src)}
            >
              {/* Image */}
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-6">
                {image.title && (
                  <div>
                    <p className="text-white text-sm uppercase tracking-widest font-semibold">
                      {image.title}
                    </p>
                  </div>
                )}
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-white/0 group-hover:border-white/20 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-soft-lg">
            <Image
              src={selectedImage}
              alt="Selected"
              fill
              className="object-cover"
            />
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-300"
              aria-label="Close"
            >
              <span className="text-xl">✕</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}