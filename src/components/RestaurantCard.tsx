import Image from 'next/image';
import { Restaurant } from '@/types';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

const formatTime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
};

const isRestaurantOpen = (openAt: number, closeAt: number): boolean => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  if (closeAt > openAt) {
    
    return currentMinutes >= openAt && currentMinutes <= closeAt;
  } else {
    
    return currentMinutes >= openAt || currentMinutes <= closeAt;
  }
};

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  const isOpen = isRestaurantOpen(restaurant.open_at, restaurant.close_at);
  const hours = `${formatTime(restaurant.open_at)} - ${formatTime(restaurant.close_at)}`;

  return (
    <div
      className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow duration-200"
      onClick={onClick}
    >
      <div className="relative h-28 overflow-hidden">
        <div className={`absolute top-1.5 right-1.5 text-white text-xs px-2.5 py-0.5 rounded-full font-medium z-10 ${
          isOpen ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {isOpen ? 'Open' : 'Closed'}
        </div>
        <Image
          src={restaurant.bannerImage}
          alt={restaurant.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute bottom-2 left-2">
          <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center shadow-sm">
            <Image
              src={restaurant.logo}
              alt={`${restaurant.name} logo`}
              width={28}
              height={28}
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-medium text-gray-900 mb-0.5">
              {restaurant.name}
            </h3>
            <p className="text-sm text-gray-500">
              {hours}
            </p>
          </div>
          <div className="flex items-center">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              isOpen
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {isOpen ? 'Now Open' : 'Closed'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
