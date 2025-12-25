'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { getCollectionById, Collection, ServiceType } from '@/services/collection-api.service';
import { Loading } from '@/components/ui/loading';
import { OrderType, isValidOrderType } from '@/types/orderTypes';

const SERVICE_TYPE_LABELS: Record<ServiceType, { label: string; icon: string; color: string }> = {
  [ServiceType.DINE_IN]: { label: 'Dine-In', icon: '🍽️', color: 'bg-purple-100 text-purple-800' },
  [ServiceType.PICKUP]: { label: 'Pickup', icon: '🏃', color: 'bg-green-100 text-green-800' },
  [ServiceType.DRIVE_THRU]: { label: 'Drive-Thru', icon: '🚗', color: 'bg-blue-100 text-blue-800' },
  [ServiceType.DELIVERY]: { label: 'Delivery', icon: '🚚', color: 'bg-orange-100 text-orange-800' },
};

export default function CollectionDetailPage() {
  const [collection, setCollection] = useState<Collection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const collectionId = params.id as string;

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
    async function fetchCollection() {
      try {
        const response = await getCollectionById(collectionId);
        setCollection(response.data);
      } catch (err) {
        console.error('Failed to fetch collection:', err);
        setError('Failed to load collection');
      } finally {
        setLoading(false);
      }
    }

    if (collectionId) {
      fetchCollection();
    }
  }, [collectionId]);

  useEffect(() => {
    if (collection) {
      document.title = `${collection.name} - TapGo`;
    }
  }, [collection]);

  const handleBranchClick = (restaurantId: number, branchId: number, menuId?: number) => {
    
    const firstMenuId = menuId || collection?.branches.find((b) => b.id === branchId)?.menus[0]?.id;
    if (firstMenuId) {
      const url = `/restaurants/${restaurantId}/branches/${branchId}/menus/${firstMenuId}`;

      const tableParam = searchParams.get('t');

      const params = new URLSearchParams();
      if (collection?.serviceType) params.set('orderType', collection.serviceType);
      if (tableParam) params.set('t', tableParam);

      const queryString = params.toString();
      router.push(`${url}${queryString ? `?${queryString}` : ''}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loading message="Loading collection..." />
      </div>
    );
  }

  if (error || !collection) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Collection Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'This collection does not exist'}</p>
          <button
            onClick={() => router.push('/restaurants')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Browse All Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl lg:text-4xl font-bold">{collection.name}</h1>
              {collection.serviceType && (
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${SERVICE_TYPE_LABELS[collection.serviceType].color}`}>
                  {SERVICE_TYPE_LABELS[collection.serviceType].icon} {SERVICE_TYPE_LABELS[collection.serviceType].label}
                </span>
              )}
            </div>
            <p className="text-blue-100 mt-1">
              {collection.branchCount} {collection.branchCount === 1 ? 'Restaurant' : 'Restaurants'}
            </p>
          </div>

          {collection.description && (
            <p className="text-lg text-blue-50 max-w-3xl">{collection.description}</p>
          )}
        </div>

        {}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collection.branches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() =>
                  branch.restaurant && handleBranchClick(branch.restaurant.id, branch.id, branch.menus[0]?.id)
                }
              >
                {}
                <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden">
                  {branch.restaurant?.logoUrl ? (
                    <img
                      src={branch.restaurant.logoUrl}
                      alt={branch.restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {}
                <div className="p-6">
                  {}
                  <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {branch.restaurant?.name || 'Unknown Restaurant'}
                  </h3>

                  {}
                  <p className="text-sm text-gray-500 mb-3">{branch.name}</p>

                  {}
                  <div className="flex items-start text-sm text-gray-600 mb-3">
                    <svg
                      className="w-5 h-5 mr-2 text-gray-400 flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="line-clamp-2">{branch.address}</span>
                  </div>

                  {}
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <svg
                      className="w-5 h-5 mr-2 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span>{branch.phone}</span>
                  </div>

                  {}
                  {branch.menus && branch.menus.length > 0 && (
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500 mb-2">Available Menus:</p>
                      <div className="flex flex-wrap gap-2">
                        {branch.menus.map((menu) => (
                          <span
                            key={menu.id}
                            className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                          >
                            {menu.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {}
        {collection.branches.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No restaurants in this collection yet
            </h3>
            <p className="text-gray-600">Check back later for updates</p>
          </div>
        )}
      </div>
    </div>
  );
}
