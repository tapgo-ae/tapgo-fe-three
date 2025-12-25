'use client';

const partners = [
  {
    name: 'The Grill House',
    location: 'Dubai Marina',
    quote: 'TapGo reduced our table turnover time by 40%. Our customers love the seamless ordering experience.',
    improvement: '40% faster turnover',
    logo: 'GH',
  },
  {
    name: 'Sakura Sushi',
    location: 'Downtown Dubai',
    quote: 'Digital tipping has increased our staff tips by 300%. The team is more motivated than ever.',
    improvement: '300% more tips',
    logo: 'SS',
  },
  {
    name: 'Café Milano',
    location: 'Business Bay',
    quote: 'We saved 3 hours daily on order management. TapGo handles it all automatically.',
    improvement: '3 hours saved daily',
    logo: 'CM',
  },
];

export default function PartnerRestaurants() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Leading Restaurants
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join hundreds of restaurants already transforming their operations with TapGo
          </p>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              {}
              <div className="mb-6">
                <svg className="w-10 h-10 text-blue-100" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {}
              <p className="text-gray-600 mb-6 leading-relaxed">
                &ldquo;{partner.quote}&rdquo;
              </p>

              {}
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium mb-6">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                {partner.improvement}
              </div>

              {}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                  {partner.logo}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{partner.name}</h4>
                  <p className="text-gray-500 text-sm">{partner.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">100+</div>
            <div className="text-gray-600">Partner Restaurants</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">50K+</div>
            <div className="text-gray-600">Orders Processed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-gray-600">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">24hr</div>
            <div className="text-gray-600">Setup Time</div>
          </div>
        </div>
      </div>
    </section>
  );
}
