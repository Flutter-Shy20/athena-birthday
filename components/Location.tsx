'use client';

import { eventData } from '@/data/eventData';

export default function Location() {
  return (
    <section className="py-20 md:py-32 bg-white/40 backdrop-blur-sm relative">
      {/* Decorative element */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-lavender/20 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Event{' '}
            <span className="bg-gradient-to-r from-soft-pink to-lavender bg-clip-text text-transparent">
              Location
            </span>
          </h2>
          <p className="text-lg text-gray-600 font-light">Find us at this beautiful venue</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-soft-lg h-96 lg:h-full min-h-96 animate-slide-up">
            <iframe
              src={eventData.googleMapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>

          {/* Location Info */}
          <div className="flex flex-col justify-center gap-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {/* Venue Card */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-soft border border-white/50">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {eventData.eventLocation}
              </h3>
              <p className="text-gray-600 font-light mb-6 leading-relaxed">
                A stunning garden venue perfect for celebrating Athena's first birthday with grace and elegance.
              </p>

              {/* Address */}
              <div className="flex items-start gap-4 mb-8 p-6 bg-gradient-to-r from-rose/10 to-lavender/10 rounded-xl border border-rose/20">
                <span className="text-3xl">📍</span>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-1">
                    Address
                  </p>
                  <p className="text-gray-800 font-semibold text-lg leading-relaxed">
                    {eventData.eventAddress}
                  </p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(eventData.eventAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-soft-pink to-rose text-white font-semibold rounded-full shadow-soft hover:shadow-soft-lg transform hover:scale-105 transition-all duration-300 text-center"
                >
                  Open in Google Maps
                </a>
                <a
                  href={`https://maps.apple.com/?address=${encodeURIComponent(eventData.eventAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-4 bg-white/80 text-gray-700 font-semibold rounded-full shadow-soft hover:shadow-soft-lg backdrop-blur-sm border border-white/50 hover:bg-white transition-all duration-300 text-center"
                >
                  Apple Maps
                </a>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-lavender/40 to-rose/20 rounded-2xl p-8 border border-lavender/30">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>💡</span> Pro Tip
              </h4>
              <p className="text-gray-700 font-light leading-relaxed">
                The venue has ample parking available. We recommend arriving 15 minutes early to find a comfortable spot and freshen up before the celebration begins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}