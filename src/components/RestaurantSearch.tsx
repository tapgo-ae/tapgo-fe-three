'use client';

import { useState } from 'react';
import { Restaurant } from '@/types';

interface RestaurantSearchProps {
  restaurants: Restaurant[];
  onSearch: (results: Restaurant[]) => void;
}

export default function RestaurantSearch({ restaurants, onSearch }: RestaurantSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      onSearch(restaurants);
    } else {
      const lowercaseQuery = query.toLowerCase();
      const results = restaurants.filter((restaurant) => 
        restaurant.name.toLowerCase().includes(lowercaseQuery)
      );
      onSearch(results);
    }
  };

  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg
          className="h-4 w-4 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        placeholder="Search by restaurant name"
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full pl-10 pr-12 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
      />
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
        <span className="text-sm text-gray-400 font-medium">AZ</span>
      </div>
    </div>
  );
}
