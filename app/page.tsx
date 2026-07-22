'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import EventDetails from '@/components/EventDetails';
import Timeline from '@/components/Timeline';
import Gallery from '@/components/Gallery';
import Location from '@/components/Location';
import Rsvp from '@/components/Rsvp';
import Footer from '@/components/Footer';

export default function Home() {
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);

  return (
    <main className="w-full overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/70 backdrop-blur-md border-b border-white/50 shadow-soft">
        <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-soft-pink to-lavender bg-clip-text text-transparent">
              Athena's 1st
            </h1>
          </div>
          <button
            onClick={() => setIsRsvpOpen(true)}
            className="px-6 py-2 bg-gradient-to-r from-soft-pink to-rose text-white font-semibold rounded-full shadow-soft hover:shadow-soft-lg transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
          >
            RSVP
          </button>
        </div>
      </nav>

      {/* Sections */}
      <Hero onRsvpClick={() => setIsRsvpOpen(true)} />
      <About />
      <EventDetails />
      <Timeline />
      <Gallery />
      <Location />
      <Footer />

      {/* RSVP Modal */}
      <Rsvp isOpen={isRsvpOpen} onClose={() => setIsRsvpOpen(false)} />
    </main>
  );
}