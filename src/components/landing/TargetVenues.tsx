'use client';

const venues = [
  {
    title: 'Restaurants',
    description: 'Full-service dining with seamless table ordering and payment',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    title: 'Cafes',
    description: 'Quick-service with counter and table ordering options',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Drive-Thrus',
    description: 'Streamlined car-side ordering with vehicle matching',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Food Trucks',
    description: 'Mobile ordering perfect for festivals and events',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    gradient: 'from-green-500 to-emerald-500',
  },
];

export default function TargetVenues() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Perfect For Your Business
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            TapGo works seamlessly across different types of food service businesses
          </p>
        </div>

        {}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {}
              <div className={`absolute inset-0 bg-gradient-to-br ${venue.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {}
              <div className="relative z-10">
                <div className="w-14 h-14 bg-gray-100 group-hover:bg-white/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <span className="text-gray-600 group-hover:text-white transition-colors">
                    {venue.icon}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-white mb-2 transition-colors">
                  {venue.title}
                </h3>
                <p className="text-gray-600 group-hover:text-white/90 text-sm transition-colors">
                  {venue.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
