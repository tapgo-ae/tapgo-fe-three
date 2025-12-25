import apiClient from '../utils/api-client';

export interface GetBranchMenuDetailsByIdResponse {
  id: number;
  branchId: number;
  name: string;
  categories: {
    id: number;
    name: string;
    description: string;
    sortOrder: number;
    items: {
      id: number;
      name: string;
      description: string;
      basePrice: number;
      images: string[];
      isAvailable: boolean;
      tags: string[];
      dietaryLabels: string[];
      allergens: string[];
      calories?: number;
      spicyLevel?: number;
      optionGroups: {
        id: number;
        name: string;
        type: string;
        isRequired: boolean;
        minSelections: number;
        maxSelections: number;
        sortOrder: number;
        options: {
          id: number;
          name: string;
          priceModifier: number;
          isDefault: boolean;
          isAvailable: boolean;
          sortOrder: number;
        }[];
      }[];
    }[];
  }[];
}

export async function getAllRestaurants(locationId?: string): Promise<any> {
  try {
    const url = locationId 
      ? `consumer/restaurants?location=${locationId}`
      : 'consumer/restaurants';
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    throw error;
  }
}

export async function getRestaurantWithBranches(
  restaurantId: string,
): Promise<any> {
  try {
    const response = await apiClient.get(
      `consumer/restaurants/${restaurantId}`,
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching restaurant with branches:', error);
    throw error;
  }
}

export async function getRestaurantDetailsById(
  restaurantId: string,
  branchId: string,
): Promise<any> {
  try {
    const response = await apiClient.get(
      `consumer/restaurants/${restaurantId}/branches/${branchId}`,
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching restaurant details:', error);
    throw error;
  }
}

export async function getBranchMenuDetailsById(
  restaurantId: string,
  branchId: string,
  menuId: string,
): Promise<any> {
  try {
    const response = await apiClient.get(
      `consumer/restaurants/${restaurantId}/branches/${branchId}/menus/${menuId}`,
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching branch menu details:', error);
    throw error;
  }
}
