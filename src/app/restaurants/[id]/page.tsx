'use client';

import Footer from '@/components/Footer';
import OrderHistoryModal from '@/components/OrderHistoryModal';
import { Loading } from '@/components/ui/loading';
import { getRestaurantWithBranches } from '@/services/restaurant-api.service';
import { getFeatureFlags, isFeatureEnabled } from '@/utils/feature-flags';
import Image from 'next/image';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { OrderType, isValidOrderType } from '@/types/orderTypes';

interface RestaurantWithBranches {
  id: number;
  name: string;
  logoUrl: string;
  bannerUrl: string;
  description: string | null;
  branches: {
    id: number;
    name: string;
    address: string;
    phone: string;
  }[];
}

export default function RestaurantDetailsPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const searchParams = useSearchParams();
  const [restaurant, setRestaurant] = useState<RestaurantWithBranches | null>(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const flags = getFeatureFlags();

  useEffect(() => {
    const orderTypeParam = searchParams.get('orderType');
    const tableParam = searchParams.get('t');

    if (orderTypeParam && isValidOrderType(orderTypeParam)) {
      sessionStorage.setItem('orderType', orderTypeParam);

      if (orderTypeParam === OrderType.DINE_IN && tableParam) {
        sessionStorage.setItem('tableNumber', tableParam);
      } else {
        sessionStorage.removeItem('tableNumber');
      }
    }
  }, [searchParams]);

  useEffect(() => {
    async function fetchRestaurantDetails() {
      if (!id) return;

      try {
        const data = await getRestaurantWithBranches(id);
        setRestaurant(data);
      } catch (error) {
        console.error('Failed to fetch restaurant details:', error);
      }
    }

    fetchRestaurantDetails();
  }, [id, router]);

  useEffect(() => {
    if (restaurant) {
      document.title = `${restaurant.name} - TapGo`;
    }
  }, [restaurant]);

  if (!restaurant) {
    return <Loading message="Loading restaurant details..." fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <div className="relative h-64 lg:h-80 overflow-hidden">
        <button
          onClick={() => router.back()}
          className="lg:hidden absolute top-4 left-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all duration-200"
        >
          <svg
            className="w-5 h-5 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {flags.showOrderHistory && (
          <button
            onClick={() => setIsOrderHistoryOpen(true)}
            className="absolute top-4 right-4 z-10 flex items-center space-x-1.5 bg-white/90 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg hover:bg-white transition-all duration-200"
          >
            <span className="text-sm font-medium text-gray-700">Orders</span>
            <svg
              className="w-4 h-4 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </button>
        )}

        <Image
          src={restaurant.bannerUrl}
          alt={restaurant.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 100vw"
        />

        {}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        {}
        <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                <Image
                  src={restaurant.logoUrl}
                  alt={`${restaurant.name} logo`}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div className="text-white">
                <h1 className="text-2xl lg:text-3xl font-bold mb-1.5">{restaurant.name}</h1>
                {restaurant.description && (
                  <p className="text-white/90 text-sm lg:text-base">{restaurant.description}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="mb-6">
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-1.5">Select a branch</h2>
          <p className="text-gray-600 text-sm">Choose from our available locations</p>
        </div>

        {}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {restaurant.branches.map((branch) => (
            <div
              key={branch.id}
              onClick={() => router.push(`/restaurants/${restaurant.id}/branches/${branch.id}`)}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                <div className="p-4">
                  {}
                  <h3 className="text-lg font-bold text-gray-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                    {branch.name}
                  </h3>

                  {}
                  <div className="flex items-start text-gray-600 mb-2.5">
                    <svg
                      className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm leading-relaxed">{branch.address}</span>
                  </div>

                  {}
                  <div className="flex items-center text-gray-600 mb-3">
                    <svg
                      className="w-4 h-4 mr-2 flex-shrink-0 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-sm">{branch.phone}</span>
                  </div>

                  {}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-sm text-gray-500 font-medium">View Menus</span>
                    <svg
                      className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform duration-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {restaurant.branches.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1.5">No branches available</h3>
            <p className="text-gray-500 text-sm">This restaurant doesn't have any branches configured yet.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      {isFeatureEnabled('showFooter') && <Footer />}

      {/* Order History Modal */}
      <OrderHistoryModal isOpen={isOrderHistoryOpen} onClose={() => setIsOrderHistoryOpen(false)} />
    </div>
  );
}
