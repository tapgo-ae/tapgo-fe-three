'use client';

import OrderHistoryModal from '@/components/OrderHistoryModal';
import { Card } from '@/components/card';
import { Loading } from '@/components/ui/loading';
import { getRestaurantDetailsById } from '@/services/restaurant-api.service';
import { getFeatureFlags } from '@/utils/feature-flags';
import Image from 'next/image';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { OrderType, isValidOrderType } from '@/types/orderTypes';

export interface GetRestaurantByNameResponse {
  id: number;
  name: string;
  logoUrl: string;
  bannerUrl: string;
  description: string | null;
  branch: {
    id: number;
    name: string;
    isCurrentlyOpen: boolean;
    schedules: {
      dayOfWeek: string;
      isOpen: boolean;
      openAt: string;
      closeAt: string;
    }[];
    menus: {
      id: number;
      name: string;
      bannerUrl: string;
    }[];
  };
}

export default function RestaurantPage() {
  const { id, branchId } = useParams() as { id: string; branchId: string };
  const router = useRouter();
  const searchParams = useSearchParams();
  const [restaurant, setRestaurant] = useState<GetRestaurantByNameResponse | null>(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const flags = getFeatureFlags();

  useEffect(() => {
    const orderTypeParam = searchParams.get('orderType');
    const tableParam = searchParams.get('t');

    if (orderTypeParam && isValidOrderType(orderTypeParam)) {
      sessionStorage.setItem('orderType', orderTypeParam);
      sessionStorage.setItem('currentBranchId', branchId);

      if (orderTypeParam === OrderType.DINE_IN && tableParam) {
        sessionStorage.setItem('tableNumber', tableParam);
      } else {
        sessionStorage.removeItem('tableNumber');
      }
    }
  }, [searchParams, branchId]);

  useEffect(() => {
    async function fetchRestaurantDetails() {
      if (!id || !branchId) return;

      try {
        const data = await getRestaurantDetailsById(id, branchId);
        setRestaurant(data);
      } catch (error) {
        console.error('Failed to fetch restaurant details:', error);
      }
    }

    fetchRestaurantDetails();
  }, [id, branchId, router]);

  useEffect(() => {
    if (restaurant) {
      document.title = `${restaurant.branch.name} - ${restaurant.name} - TapGo`;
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
                <p className="text-white/90 text-base">{restaurant.branch.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="mb-6">
          <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-1.5">Select a menu</h2>
          <p className="text-gray-600 text-sm">Choose from our available menu collections</p>
        </div>

        {}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {restaurant.branch.menus.map((menu) => (
            <div
              key={menu.id}
              onClick={() => router.push(`/restaurants/${restaurant.id}/branches/${restaurant.branch.id}/menus/${menu.id}`)}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                <div className="relative h-40 lg:h-48 overflow-hidden">
                  <Image
                    src={menu.bannerUrl}
                    alt={menu.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold text-base lg:text-lg leading-tight">
                      {menu.name}
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 font-medium">Explore Menu</span>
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

        {restaurant.branch.menus.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1.5">No menus available</h3>
            <p className="text-gray-500 text-sm">This branch doesn't have any menus configured yet.</p>
          </div>
        )}
      </div>

      {/* Order History Modal */}
      <OrderHistoryModal isOpen={isOrderHistoryOpen} onClose={() => setIsOrderHistoryOpen(false)} />
    </div>
  );
}
