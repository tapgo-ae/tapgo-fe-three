import apiClient from '../utils/api-client';
import { OrderType } from '@/types/orderTypes';

export interface BranchPaymentMethods {
  acceptsCard: boolean;
  acceptsCash: boolean;
}

export interface BranchAvailableOrderTypes {
  availableOrderTypes: OrderType[];
}

export const branchService = {
  
  async getPaymentMethods(branchId: number): Promise<BranchPaymentMethods> {
    try {
      const response = await apiClient.get<BranchPaymentMethods>(
        `consumer/restaurants/branches/${branchId}/payment-methods`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching branch payment methods:', error);
      throw error;
    }
  },

  async getAvailableOrderTypes(branchId: number): Promise<OrderType[]> {
    try {
      const response = await apiClient.get<BranchAvailableOrderTypes>(
        `consumer/restaurants/branches/${branchId}/available-order-types`
      );
      return response.data.availableOrderTypes;
    } catch (error) {
      console.error('Error fetching available order types:', error);
      
      return [OrderType.DINE_IN, OrderType.PICKUP, OrderType.DELIVERY, OrderType.DRIVE_THRU];
    }
  },
};
