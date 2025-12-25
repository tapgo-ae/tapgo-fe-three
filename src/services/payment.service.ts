import apiClient from '../utils/api-client';

export interface InitiatePaymentResponse {
  sessionId: string;
  countryCode: string;
}

export interface ExecutePaymentRequest {
  sessionId: string;
  orderId: string;
  customerName: string;
  customerMobile: string;
}

export interface ExecutePaymentResponse {
  redirectUrl: string;
  invoiceId: string;
  paymentId: string;
}

export interface RetryPaymentRequest {
  orderId: string;
}

export interface RetryPaymentResponse {
  redirectUrl: string;
  invoiceId: string;
}

export interface VerifyPaymentRequest {
  orderId: string;
  invoiceId?: string;
  paymentId?: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  orderId: string;
  paymentStatus: string;
  orderStatus: string;
  message?: string;
}

export const paymentService = {
  
  async initiatePayment(): Promise<InitiatePaymentResponse> {
    try {
      const response = await apiClient.post<InitiatePaymentResponse>(
        'consumer/payments/initiate',
        {}
      );
      return response.data;
    } catch (error) {
      console.error('Error initiating payment:', error);
      throw error;
    }
  },

  async executePayment(
    data: ExecutePaymentRequest
  ): Promise<ExecutePaymentResponse> {
    try {
      const response = await apiClient.post<ExecutePaymentResponse>(
        'consumer/payments/execute',
        data
      );
      return response.data;
    } catch (error) {
      console.error('Error executing payment:', error);
      throw error;
    }
  },

  async retryPayment(
    data: RetryPaymentRequest
  ): Promise<RetryPaymentResponse> {
    try {
      const response = await apiClient.post<RetryPaymentResponse>(
        'consumer/payments/retry',
        data
      );
      return response.data;
    } catch (error) {
      console.error('Error retrying payment:', error);
      throw error;
    }
  },

  async verifyPayment(
    data: VerifyPaymentRequest
  ): Promise<VerifyPaymentResponse> {
    try {
      const response = await apiClient.post<VerifyPaymentResponse>(
        'consumer/payments/verify',
        data
      );
      return response.data;
    } catch (error) {
      console.error('Error verifying payment:', error);
      throw error;
    }
  },
};
