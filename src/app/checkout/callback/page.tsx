'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { paymentService } from '@/services/payment.service';

export default function PaymentCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'verifying' | 'success' | 'failed'>('verifying');
  const [message, setMessage] = useState('');
  const [orderId, setOrderId] = useState<string>('');

  useEffect(() => {
    document.title = 'Payment - TapGo';
  }, []);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        
        const paymentId = searchParams.get('paymentId');
        const orderIdParam = searchParams.get('orderId');
        const error = searchParams.get('error');

        if (!paymentId || !orderIdParam) {
          setStatus('failed');
          setMessage('Invalid callback parameters');
          return;
        }

        setOrderId(orderIdParam);

        if (error) {
          setStatus('failed');
          setMessage('Payment was cancelled or failed. Please try again.');
          return;
        }

        const verificationResult = await paymentService.verifyPayment({
          paymentId,
          orderId: orderIdParam,
        });

        if (verificationResult.success && verificationResult.paymentStatus === 'Paid') {
          setStatus('success');
          setMessage('Payment successful! Your order has been confirmed.');

          sessionStorage.removeItem('cartItems');

          setTimeout(() => {
            router.push(`/order/${orderIdParam}`);
          }, 2000);
        } else {
          setStatus('failed');
          setMessage(verificationResult.message || 'Payment verification failed. Please contact support.');
        }
      } catch (error) {
        console.error('Payment verification error:', error);
        setStatus('failed');
        setMessage('An error occurred while verifying your payment. Please contact support.');
      }
    };

    verifyPayment();
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {status === 'verifying' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4">
                <svg className="animate-spin h-16 w-16 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Verifying Payment</h2>
              <p className="text-gray-600">
                Please wait while we confirm your payment...
              </p>
            </div>
          )}

          {status === 'success' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
              <p className="text-gray-600 mb-6">{message}</p>
              <p className="text-sm text-gray-500">
                Redirecting to your order...
              </p>
            </div>
          )}

          {status === 'failed' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h2>
              <p className="text-gray-600 mb-6">{message}</p>
              <div className="space-y-3">
                {orderId && (
                  <button
                    onClick={() => router.push(`/order/${orderId}`)}
                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
                  >
                    View Order & Retry Payment
                  </button>
                )}
                <button
                  onClick={() => router.push('/cart')}
                  className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors"
                >
                  Go Back to Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
