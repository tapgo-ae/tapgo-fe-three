'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { orderService, Order } from '@/services/order.service';
import { paymentService } from '@/services/payment.service';
import { StatusHeader } from '@/components/order/StatusHeader';
import { RestaurantLogo } from '@/components/order/RestaurantLogo';
import { OrderDetailsCollapsible } from '@/components/order/OrderDetailsCollapsible';
import { InlineRating } from '@/components/order/InlineRating';
import { Price } from '@/components/Price';
import { pdf } from '@react-pdf/renderer';
import ReceiptPdfDocument from '@/components/order/ReceiptPdfDocument';

const statusMessages: Record<string, { title: string; subtitle: string }> = {
  pending: {
    title: 'Order Received!',
    subtitle: 'Your order has been placed and is awaiting confirmation',
  },
  
  confirmed: {
    title: 'Order Confirmed!',
    subtitle: 'Your order has been confirmed and will be prepared soon',
  },
  preparing: {
    title: 'Hang on tight!',
    subtitle: 'Your order is being prepared',
  },
  ready: {
    title: 'Order Ready!',
    subtitle: 'Your order is ready for pickup',
  },
  completed: {
    title: 'Enjoy your meal!',
    subtitle: 'Your order has been completed',
  },
  delivered: {
    title: 'Enjoy your meal!',
    subtitle: 'Your order has been delivered',
  },
  cancelled: {
    title: 'Order Cancelled',
    subtitle: 'This order has been cancelled',
  },
};

function OrderStatusPageContent() {
  const { orderId } = useParams<{ orderId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);
  const [submittingRating, setSubmittingRating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [paymentVerified, setPaymentVerified] = useState(false);

  useEffect(() => {
    document.title = 'Order Status - TapGo';
  }, []);

  useEffect(() => {
    async function fetchOrder() {
      if (!orderId) return;

      try {
        const data = await orderService.getOrder(orderId);
        setOrder(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Failed to load order details');
        setLoading(false);
      }
    }

    fetchOrder();
  }, [orderId]);

  useEffect(() => {
    async function verifyPaymentOnReturn() {
      if (!orderId) return;

      const success = searchParams.get('success');
      const paymentId = searchParams.get('paymentId');
      const invoiceId = searchParams.get('Id'); 

      if (success !== 'true' || paymentVerified) return;

      if (!order) return;

      if (order.paymentStatus === 'paid') {
        setPaymentVerified(true);
        return;
      }

      console.log('🔍 Verifying payment on return from MyFatoorah...');
      setVerifyingPayment(true);

      try {
        const result = await paymentService.verifyPayment({
          orderId: orderId as string,
          paymentId: paymentId || undefined,
          invoiceId: invoiceId || undefined,
        });

        console.log('✅ Payment verification result:', result);

        if (result.success) {
          
          const updatedOrder = await orderService.getOrder(orderId as string);
          setOrder(updatedOrder);
          setPaymentVerified(true);
        } else {
          console.warn('Payment not yet confirmed:', result.message);
        }
      } catch (err) {
        console.error('Error verifying payment:', err);
      } finally {
        setVerifyingPayment(false);
      }
    }

    verifyPaymentOnReturn();
  }, [orderId, order, searchParams, paymentVerified]);

  useEffect(() => {
    if (!orderId || !order) return;

    const isOrderFinal = order.status === 'completed' || order.status === 'delivered' || order.status === 'cancelled';
    const isPaymentFinal = order.paymentStatus === 'paid' || order.paymentStatus === 'refunded' || order.paymentMethod === 'cash';

    if (isOrderFinal && isPaymentFinal) {
      return;
    }

    const interval = setInterval(async () => {
      try {
        
        const updatedOrder = await orderService.getOrder(orderId);
        if (updatedOrder.status !== order.status || updatedOrder.paymentStatus !== order.paymentStatus) {
          setOrder(updatedOrder);
        }
      } catch (err) {
        console.error('Error polling order status:', err);
      }
    }, 5000); 

    return () => clearInterval(interval);
  }, [orderId, order]);

  const handleRetryPayment = async () => {
    if (!order) return;

    setRetrying(true);
    try {
      const orderIdStr = order.orderId || order.orderNumber;

      const paymentResponse = await paymentService.retryPayment({
        orderId: orderIdStr,
      });

      window.location.href = paymentResponse.redirectUrl;
    } catch (err) {
      console.error('Error retrying payment:', err);
      alert('Failed to retry payment. Please try again.');
      setRetrying(false);
    }
  };

  const handleSubmitRating = async (rating: number) => {
    if (!orderId) return;

    setSubmittingRating(true);
    try {
      
      await orderService.submitRating(orderId as string, rating);
      console.log('Rating submitted successfully:', rating);

      if (rating >= 4 && order?.branch?.googleMapsPlaceId) {
        const googleMapsUrl = `https://search.google.com/local/writereview?placeid=${order.branch.googleMapsPlaceId}`;
        window.open(googleMapsUrl, '_blank');
      }
    } catch (err) {
      console.error('Error submitting rating:', err);
      alert('Failed to submit rating. Please try again.');
      throw err;
    } finally {
      setSubmittingRating(false);
    }
  };

  const handleDownloadReceipt = async () => {
    if (!order) return;

    const totalAmount = typeof order.totalAmount === 'number' ? order.totalAmount : parseFloat(order.totalAmount) || 0;
    const subtotal = order.items.reduce((sum, item) => {
      const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
      return sum + (price * item.quantity);
    }, 0);

    const receiptDetails = {
      restaurantName: order.restaurantName || 'N/A',
      restaurantAddress: order.restaurantAddress,
      restaurantPhone: order.restaurantPhone,
      restaurantLogo: undefined, 
      orderNumber: order.orderNumber,
      customerName: order.customerName || 'N/A',
      customerMobile: order.customerMobile || 'N/A',
      carPlateNumber: order.carPlateNumber,
      specialRequest: order.specialRequest,
      items: order.items.map(item => {
        const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
        return {
          itemName: item.itemName,
          quantity: item.quantity,
          price: price,
          totalPrice: price * item.quantity,
          customizations: item.customizations,
          specialInstructions: item.specialInstructions,
        };
      }),
      subtotal: `AED ${subtotal.toFixed(2)}`,
      tax: undefined, 
      platformCharges: order.serviceFee ? `AED ${Number(order.serviceFee).toFixed(2)}` : undefined,
      tip: order.tipAmount && order.tipAmount > 0 ? `AED ${Number(order.tipAmount).toFixed(2)}` : undefined,
      total: `AED ${totalAmount.toFixed(2)}`,
      date: new Date().toLocaleString('en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      paymentStatus: order.paymentStatus || 'pending',
      paymentMethod: order.paymentMethod === 'cash' ? 'Cash' : 'Online Payment',
    };

    setIsDownloading(true);
    try {
      const blob = await pdf(<ReceiptPdfDocument receiptDetails={receiptDetails} />).toBlob();

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `receipt-${order.orderNumber}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      console.log('PDF generated and download initiated successfully!');
    } catch (error) {
      console.error('Error during PDF generation or download:', error);
      alert('Failed to download receipt. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const showRetryButton = order &&
    order.paymentMethod !== 'cash' &&
    (order.paymentStatus === 'pending' || order.paymentStatus === 'failed');

  const showPaymentConfirmation = order &&
    order.paymentStatus === 'paid';

  const showRating = !!order;

  const tableNumber = order?.tableNumber;

  const getInstagramUrl = (handle: string) => {
    
    const cleanHandle = handle.replace('@', '').trim();
    
    return `https://www.instagram.com/${cleanHandle}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">❌</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Not Found</h1>
          <p className="text-gray-600 mb-6">{error || 'The order you are looking for could not be found.'}</p>
          <button
            onClick={() => router.push('/restaurants')}
            className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors"
          >
            Back to Restaurants
          </button>
        </div>
      </div>
    );
  }

  const isAwaitingPayment = order.paymentMethod !== 'cash' &&
    (order.paymentStatus === 'pending' || order.paymentStatus === 'failed');

  const statusMessage = verifyingPayment
    ? {
        title: 'Verifying Payment',
        subtitle: 'Please wait while we confirm your payment...',
      }
    : isAwaitingPayment
    ? {
        title: 'Awaiting Payment',
        subtitle: 'Your payment is being processed. This may take a moment.',
      }
    : (statusMessages[order.status] || statusMessages.pending);

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <StatusHeader
        status={order.status}
        tableNumber={tableNumber}
        paymentStatus={order.paymentStatus}
        paymentMethod={order.paymentMethod}
      />

      {}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {}
        {showRetryButton && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-amber-800 mb-1">
                  {order.paymentStatus === 'failed' ? 'Payment Failed' : 'Payment Pending'}
                </h3>
                <p className="text-sm text-amber-700 mb-3">
                  {order.paymentStatus === 'failed'
                    ? 'Your payment could not be processed. Please try again.'
                    : 'Your payment is being confirmed. If it takes too long, you can try again below.'}
                </p>
                <button
                  onClick={handleRetryPayment}
                  disabled={retrying}
                  className="py-2 px-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {retrying ? 'Processing...' : (order.paymentStatus === 'failed' ? 'Retry Payment' : 'Try Again')}
                </button>
              </div>
            </div>
          </div>
        )}

        {}
        <RestaurantLogo
          restaurantName={order.restaurantName}
          logoUrl={order.restaurantLogoUrl}
        />

        {}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{statusMessage.title}</h2>
          <p className="text-gray-600">{statusMessage.subtitle}</p>
        </div>

        {}
        {showPaymentConfirmation && (
          <div className="text-center">
            <p className="text-blue-600 font-semibold text-base">
              You have fully paid your bill of{' '}
              <Price amount={typeof order.totalAmount === 'number' ? order.totalAmount : parseFloat(order.totalAmount) || 0} />
            </p>
          </div>
        )}

        {}
        <OrderDetailsCollapsible order={order} />

        {}
        {showRating && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <InlineRating
              onSubmit={handleSubmitRating}
              isSubmitting={submittingRating}
              initialRating={order.rating}
            />
          </div>
        )}

        {}
        {order.restaurantInstagramUrl && (
          <button
            onClick={() => window.open(getInstagramUrl(order.restaurantInstagramUrl!), '_blank')}
            className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-lg">
                <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">Instagram</p>
                <p className="text-sm text-gray-600">Follow us on social media</p>
              </div>
            </div>
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {}
        <div className="flex flex-col sm:flex-row gap-3 pb-6">
          <button
            onClick={handleDownloadReceipt}
            disabled={isDownloading}
            className="flex-1 py-4 px-6 bg-white border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-semibold rounded-xl transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDownloading ? 'Generating PDF...' : 'Get the receipt'}
          </button>
          <button
            onClick={() => {
              if (order.restaurantId && order.branchId && order.menuId) {
                const params = new URLSearchParams();
                if (order.serviceType) params.set('orderType', order.serviceType);
                if (order.serviceType === 'dine-in' && order.tableNumber) params.set('t', order.tableNumber);
                const queryString = params.toString();
                router.push(`/restaurants/${order.restaurantId}/branches/${order.branchId}/menus/${order.menuId}${queryString ? `?${queryString}` : ''}`);
              } else {
                router.push('/restaurants');
              }
            }}
            className="flex-1 py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-md"
          >
            New order
          </button>
        </div>
      </div>
    </div>
  );
}

export default function OrderStatusPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    }>
      <OrderStatusPageContent />
    </Suspense>
  );
}
