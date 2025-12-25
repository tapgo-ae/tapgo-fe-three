import apiClient from '../utils/api-client';

export enum ServiceType {
  DINE_IN = 'dine-in',
  PICKUP = 'pickup',
  DRIVE_THRU = 'drive-thru',
  DELIVERY = 'delivery',
}

export interface CollectionBranch {
  id: number;
  name: string;
  address: string;
  phone: string;
  latitude?: number;
  longitude?: number;
  restaurant: {
    id: number;
    name: string;
    logoUrl?: string;
  };
  menus: Array<{
    id: number;
    name: string;
  }>;
}

export interface Collection {
  id: number;
  name: string;
  description?: string;
  serviceType?: ServiceType;
  branches: CollectionBranch[];
  branchCount: number;
}

export interface CollectionDetailResponse {
  data: Collection;
}

export async function getCollectionById(id: string | number): Promise<CollectionDetailResponse> {
  try {
    const response = await apiClient.get(`consumer/collections/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching collection:', error);
    throw error;
  }
}
