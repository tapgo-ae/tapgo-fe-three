'use client';

const partners = [
  { name: 'Restaurant A', placeholder: 'RA' },
  { name: 'Cafe B', placeholder: 'CB' },
  { name: 'Grill House', placeholder: 'GH' },
  { name: 'Pizza Palace', placeholder: 'PP' },
  { name: 'Sushi Bar', placeholder: 'SB' },
  { name: 'Burger Joint', placeholder: 'BJ' },
  { name: 'Thai Kitchen', placeholder: 'TK' },
  { name: 'Indian Spice', placeholder: 'IS' },
];

export default function PartnerLogos() {
  
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-12 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500 text-sm font-medium mb-8 uppercase tracking-wider">
          Trusted by Leading Restaurants
        </p>

        <div className="relative">
          {}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10" />

          {}
          <div className="flex animate-marquee hover:[animation-play-state:paused]">
            {duplicatedPartners.map((partner, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 flex items-center justify-center"
              >
                <div className="w-24 h-12 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 font-semibold text-lg hover:text-gray-600 hover:border-gray-200 transition-all grayscale hover:grayscale-0">
                  {partner.placeholder}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
