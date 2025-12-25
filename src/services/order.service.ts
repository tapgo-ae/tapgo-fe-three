import apiClient from '../utils/api-client';

export interface OrderItemCustomization {
  groupName: string;
  optionName: string;
  priceModifier: number;
}

export interface CreateOrderRequest {
  branchId: number;
  menuId: number;
  customerName: string;
  customerMobile: string;
  carPlateNumber?: string;
  tableNumber?: string;
  specialRequest?: string;
  paymentMethod: 'cash' | 'card';
  serviceType?: 'dine-in' | 'pickup' | 'drive-thru' | 'delivery';
  tipAmount?: number;
  items: {
    menuItemId: number;
    quantity: number;
    customizations?: OrderItemCustomization[];
    specialInstructions?: string;
  }[];
}

export interface CreateOrderResponse {
  orderId: string;
  orderNumber: string;
  subtotal: number;
  serviceFee: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  paymentGateway?: string;
}

export interface BranchInfo {
  id: number;
  name: string;
  address: string;
  phone?: string;
  googleMapsPlaceId?: string;
}

export interface Order {
  id: string;
  orderId?: string;
  orderNumber: string;
  branchId: number;
  menuId: number;
  customerName: string;
  customerMobile: string;
  carPlateNumber?: string;
  specialRequest?: string;
  serviceType?: 'dine-in' | 'pickup' | 'drive-thru' | 'delivery';
  tableNumber?: string;
  subtotal?: number;
  serviceFee?: number;
  tipAmount?: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'delivered' | 'cancelled';
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded';
  branch?: BranchInfo;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
  
  estimatedTime?: number; 
  restaurantId?: number;
  restaurantName?: string;
  restaurantLogoUrl?: string;
  restaurantAddress?: string;
  restaurantPhone?: string;
  restaurantInstagramUrl?: string;
  paymentMethod?: string;
  paymentGateway?: string;
  rating?: number;
  ratingSubmittedAt?: string;
}

export interface OrderItem {
  id: string;
  menuItemId: number;
  quantity: number;
  price: number;
  itemName: string;
  customizations?: OrderItemCustomization[];
  specialInstructions?: string;
}

export interface ValidateOrderResponse {
  valid: boolean;
  unavailableItems: {
    id: number;
    name: string;
  }[];
}

export interface CheckoutConfigRequest {
  branchId: number;
  estimatedSubtotal: number;
}

export interface CheckoutConfigResponse {
  platformCharge: number;
  deliveryFee: number;
  minOrderAmount: number;
  availablePaymentMethods: {
    cash: boolean;
    card: boolean;
  };
  availableOrderTypes: {
    delivery: boolean;
    pickup: boolean;
    dineIn: boolean;
    driveThru: boolean;
  };
}

export const orderService = {
  
  async createOrder(data: CreateOrderRequest): Promise<CreateOrderResponse> {
    try {
      const response = await apiClient.post<CreateOrderResponse>(
        'consumer/orders',
        data
      );
      return response.data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  async getOrder(orderId: string): Promise<Order> {
    try {
      const response = await apiClient.get<Order>(`consumer/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  },

  async getOrderStatus(orderId: string): Promise<{ status: Order['status'] }> {
    try {
      const response = await apiClient.get<{ status: Order['status'] }>(
        `consumer/orders/${orderId}/status`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching order status:', error);
      throw error;
    }
  },

  async validateOrder(data: CreateOrderRequest): Promise<ValidateOrderResponse> {
    try {
      const response = await apiClient.post<ValidateOrderResponse>(
        'consumer/orders/validate',
        data
      );
      return response.data;
    } catch (error) {
      console.error('Error validating order:', error);
      throw error;
    }
  },

  async getCheckoutConfig(data: CheckoutConfigRequest): Promise<CheckoutConfigResponse> {
    try {
      const response = await apiClient.post<CheckoutConfigResponse>(
        'consumer/orders/checkout-config',
        data
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching checkout config:', error);
      throw error;
    }
  },

  async submitRating(orderId: string, rating: number): Promise<{ success: boolean; rating: number; ratingSubmittedAt: string }> {
    try {
      const response = await apiClient.patch<{ success: boolean; rating: number; ratingSubmittedAt: string }>(
        `consumer/orders/${orderId}/rating`,
        { rating }
      );
      return response.data;
    } catch (error) {
      console.error('Error submitting rating:', error);
      throw error;
    }
  },
};
