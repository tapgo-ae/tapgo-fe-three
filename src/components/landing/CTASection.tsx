'use client';

import DemoForm from './DemoForm';

export default function CTASection() {
  return (
    <section id="cta-section" className="py-16 lg:py-24 bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {}
          <div className="text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Restaurant?
            </h2>
            <p className="text-lg text-blue-100 mb-8">
              Book a free demo and see how TapGo can increase your revenue, reduce wait times, and delight your customers.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Free personalized demo</p>
                  <p className="text-blue-200 text-sm">See TapGo tailored to your business needs</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Setup in 24 hours</p>
                  <p className="text-blue-200 text-sm">Quick onboarding with dedicated support</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">No credit card required</p>
                  <p className="text-blue-200 text-sm">Start your free trial risk-free</p>
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-2xl">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Book Your Free Demo
            </h3>
            <DemoForm />
          </div>
        </div>
      </div>
    </section>
  );
}
