import { Restaurant } from '@/types';

export const restaurants: Restaurant[] = [
  {
    id: 'feels',
    name: 'Feels',
    logo: '/restaurants/feels-logo.svg',
    bannerImage: '/restaurants/feels-banner.svg',
    open_at: 540, 
    close_at: 1020, 
    categories: [
      {
        id: 1,
        name: 'FEELS AD MENU',
        items: [],
      },
      {
        id: 2,
        name: 'FEELS AD MENU',
        items: [],
      },
    ],
  },
  {
    id: 'leen',
    name: 'Leen',
    logo: '/restaurants/leen-logo.svg',
    bannerImage: '/restaurants/leen-banner.svg',
    open_at: 480, 
    close_at: 60, 
    categories: [
      {
        id: 'hot-classic-cafe',
        name: 'HOT CLASSIC CAFE',
        items: [
          {
            id: 'espresso',
            name: 'Espresso',
            price: 9.0,
            category: 'HOT CLASSIC CAFE',
            available: true,
          },
          {
            id: 'double-espresso',
            name: 'Double Espresso',
            price: 13.0,
            category: 'HOT CLASSIC CAFE',
            available: true,
          },
          {
            id: 'macchiato',
            name: 'E. Macchiato',
            price: 12.0,
            category: 'HOT CLASSIC CAFE',
            available: true,
          },
          {
            id: 'double-macchiato',
            name: 'E. Double Macchiato',
            price: 15.0,
            category: 'HOT CLASSIC CAFE',
            available: true,
          },
          {
            id: 'cappuccino',
            name: 'Cappuccino',
            price: 0,
            category: 'HOT CLASSIC CAFE',
            available: true,
            description: 'Price on selection',
          },
          {
            id: 'cafe-latte',
            name: 'Cafe Latte',
            price: 0,
            category: 'HOT CLASSIC CAFE',
            available: true,
            description: 'Price on selection',
          },
        ],
      },
      {
        id: 'leen-premium-hot-cold',
        name: 'LEEN PREMIUM HOT & COLD',
        items: [],
      },
      {
        id: 'tea',
        name: 'TEA',
        items: [],
      },
    ],
  },
  {
    id: 'muncheeze',
    name: 'Muncheeze',
    logo: '/restaurants/muncheeze-logo.svg',
    bannerImage: '/restaurants/muncheeze-banner.svg',
    open_at: 780, 
    close_at: 1380, 
    categories: [],
  },
];

export const getRestaurantById = (id: string): Restaurant | undefined => {
  return restaurants.find((restaurant) => restaurant.id === id);
};

export const searchRestaurants = (query: string): Restaurant[] => {
  if (!query) return restaurants;

  const lowercaseQuery = query.toLowerCase();
  return restaurants.filter((restaurant) => restaurant.name.toLowerCase().includes(lowercaseQuery));
};
