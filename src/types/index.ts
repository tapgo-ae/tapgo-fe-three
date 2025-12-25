export interface Restaurant {
  id: string;
  name: string;
  logo: string;
  bannerImage: string;
  open_at: number; 
  close_at: number; 
  categories: MenuCategory[];
}

export interface BackendRestaurant {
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
  schedules: {
    dayOfWeek: string;
    openAt: string;
    closeAt: string;
  }[];
}

export interface MenuCategory {
  id: any;
  name: string;
  items: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  available: boolean;
  description?: string;
  image?: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  restaurant: Restaurant;
  timestamp: Date;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  total: number;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
  customization?: {
    selectedOptions: Array<{
      groupId: number;
      groupName: string;
      optionId: number;
      optionName: string;
      priceModifier: number;
    }>;
    specialInstructions?: string;
    totalPriceModifier: number;
  };
  
  cartItemId?: string;
}
