'use client';

import Image from 'next/image';

interface RestaurantLogoProps {
  restaurantName?: string;
  logoUrl?: string;
}

export function RestaurantLogo({ restaurantName, logoUrl }: RestaurantLogoProps) {
  return (
    <div className="flex justify-center py-8">
      <div className="relative">
        {}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full blur-2xl opacity-40 animate-pulse"></div>

        {}
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center shadow-xl">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={restaurantName || 'Restaurant'}
              fill
              className="rounded-full object-cover"
            />
          ) : (
            <div className="text-center">
              <span className="text-4xl sm:text-5xl font-bold text-white">
                {restaurantName ? restaurantName.charAt(0).toUpperCase() : 'R'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
