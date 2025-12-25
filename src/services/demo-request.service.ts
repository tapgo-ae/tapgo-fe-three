const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://tapgo-be.vercel.app';

export interface DemoRequestData {
  restaurantName: string;
  contactName: string;
  email: string;
  phone: string;
  locationCount?: string;
  businessType?: string;
}

export interface DemoRequestResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;
    restaurantName: string;
    contactName: string;
    email: string;
  };
}

export async function submitDemoRequest(data: DemoRequestData): Promise<DemoRequestResponse> {
  const response = await fetch(`${API_URL}/demo-requests`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to submit demo request');
  }

  return response.json();
}
