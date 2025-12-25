'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Restaurant, BackendRestaurant } from '@/types';
import { getAllRestaurants } from '@/services/restaurant-api.service';
import RestaurantSearch from '@/components/RestaurantSearch';
import RestaurantCard from '@/components/RestaurantCard';
import OrderHistoryModal from '@/components/OrderHistoryModal';
import { Loading } from '@/components/ui/loading';

const timeToMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

const convertBackendRestaurant = (backendRestaurant: BackendRestaurant): Restaurant => {
  
  const firstSchedule = backendRestaurant.schedules[0];
  const openAt = firstSchedule ? timeToMinutes(firstSchedule.openAt) : 540; 
  const closeAt = firstSchedule ? timeToMinutes(firstSchedule.closeAt) : 1260; 

  return {
    id: backendRestaurant.id.toString(),
    name: backendRestaurant.name,
    logo: backendRestaurant.logoUrl,
    bannerImage: backendRestaurant.bannerUrl,
    open_at: openAt,
    close_at: closeAt,
    categories: [], 
  };
};

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>([]);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [locationInfo, setLocationInfo] = useState<any>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const locationId = searchParams.get('location');

  useEffect(() => {
    document.title = 'Restaurants - TapGo';
  }, []);

  useEffect(() => {
    async function fetchRestaurants() {
      try {
        const response = await getAllRestaurants(locationId || undefined);
        const convertedRestaurants = response.restaurants.map(convertBackendRestaurant);
        setRestaurants(convertedRestaurants);
        setFilteredRestaurants(convertedRestaurants);

        if (response.location) {
          setLocationInfo(response.location);
        }
      } catch (error) {
        console.error('Failed to fetch restaurants:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurants();
  }, [locationId]);

  const handleRestaurantClick = (restaurant: Restaurant) => {
    router.push(`/restaurants/${restaurant.id}`);
  };

  return (
    <>
      {}
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {}
          {locationInfo && (
            <div className="text-center mb-6 bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900 mb-1.5">{locationInfo.name}</h1>
              <p className="text-base text-gray-600 mb-1">{locationInfo.description}</p>
              <p className="text-sm text-gray-500">{locationInfo.address}</p>
            </div>
          )}

          {}
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                {locationInfo ? 'Available Restaurants' : 'Select a restaurant'}
              </h2>
              {locationInfo && (
                <p className="text-gray-600 mt-0.5 text-sm">Choose from our partner restaurants at this location</p>
              )}
            </div>
            <button
              onClick={() => setIsOrderHistoryOpen(true)}
              className="flex items-center space-x-1.5 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <span className="text-sm font-medium">Orders</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </button>
          </div>

          {}
          <div className="mb-6">
            <RestaurantSearch
              restaurants={restaurants}
              onSearch={setFilteredRestaurants}
            />
          </div>

          {}
          {loading && (
            <div className="flex justify-center py-8">
              <Loading message="Loading restaurants..." />
            </div>
          )}

          {}
          {!loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  onClick={() => handleRestaurantClick(restaurant)}
                />
              ))}
            </div>
          )}

          {!loading && filteredRestaurants.length === 0 && restaurants.length > 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500 text-base">No restaurants found matching your search.</p>
            </div>
          )}
        </div>
      </div>

      {}
      <OrderHistoryModal
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
      />

    </>
  );
}
