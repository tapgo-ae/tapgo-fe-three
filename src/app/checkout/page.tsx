'use client';

import type { OrderItem } from '@/types';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { orderService, type ValidateOrderResponse, type CheckoutConfigResponse } from '@/services/order.service';
import { paymentService } from '@/services/payment.service';
import { branchService, type BranchPaymentMethods } from '@/services/branch.service';
import { OrderType, ORDER_TYPE_CONFIG, isValidOrderType } from '@/types/orderTypes';
import { formatPrice, DIRHAM_SYMBOL } from '@/utils/price';
import { Price } from '@/components/Price';
import { getFeatureFlags } from '@/utils/feature-flags';
import { useTranslations } from 'next-intl';

interface CheckoutForm {
  specialRequest: string;
  name: string;
  phone: string;
  carPlate: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const flags = getFeatureFlags();
  const tCommon = useTranslations('common');

  const [paymentError, setPaymentError] = useState<string | null>(null);

  const [form, setForm] = useState<CheckoutForm>({
    specialRequest: '',
    name: '',
    phone: '',
    carPlate: ''
  });

  const [items, setItems] = useState<OrderItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStage, setPaymentStage] = useState<'amount_selection' | 'payment_widget'>('amount_selection');
  const [sessionId, setSessionId] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('ARE');
  const [orderId, setOrderId] = useState<string>('');
  const [branchId, setBranchId] = useState<number | null>(null);
  const [menuId, setMenuId] = useState<number | null>(null);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidateOrderResponse | null>(null);
  const [orderType, setOrderType] = useState<OrderType | null>(null);
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<BranchPaymentMethods | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'cash' | 'card' | null>(null);
  const [paymentFormInit, setPaymentFormInit] = useState(false);
  const [availableOrderTypes, setAvailableOrderTypes] = useState<OrderType[]>([]);
  const [isValidating, setIsValidating] = useState(false);
  const [initialValidationDone, setInitialValidationDone] = useState(false);

  const [tipAmount, setTipAmount] = useState<number>(0);
  const [customTipAmount, setCustomTipAmount] = useState<string>('');
  const [showCustomTip, setShowCustomTip] = useState(false);

  useEffect(() => {
    document.title = 'Checkout - TapGo';
  }, []);

  useEffect(() => {
    const error = searchParams.get('error');
    const returnedOrderId = searchParams.get('orderId');

    if (error === 'payment_failed') {
      setPaymentError('Payment failed. Please try again or use a different payment method.');

      if (returnedOrderId) {
        setOrderId(returnedOrderId);
      }

      const url = new URL(window.location.href);
      url.searchParams.delete('error');
      url.searchParams.delete('orderId');
      window.history.replaceState({}, '', url.pathname);
    }
  }, [searchParams]);

  useEffect(() => {
    const savedItems = sessionStorage.getItem('cartItems');
    const savedBranchId = sessionStorage.getItem('currentBranchId');
    const savedMenuId = sessionStorage.getItem('currentMenuId');
    const savedOrderType = sessionStorage.getItem('orderType');
    const savedTableNumber = sessionStorage.getItem('tableNumber');

    if (savedItems) {
      setItems(JSON.parse(savedItems));
    } else {
      
      router.push('/cart');
      return;
    }

    if (savedBranchId) {
      setBranchId(parseInt(savedBranchId));
    }
    if (savedMenuId) {
      setMenuId(parseInt(savedMenuId));
    }
    if (savedOrderType && isValidOrderType(savedOrderType)) {
      setOrderType(savedOrderType as OrderType);
    }
    if (savedTableNumber) {
      setTableNumber(savedTableNumber);
    }

    const savedName = sessionStorage.getItem('customerName');
    const savedPhone = sessionStorage.getItem('customerPhone');
    const savedCarPlate = sessionStorage.getItem('carPlate');
    const savedRequest = sessionStorage.getItem('specialRequest');

    setForm({
      name: savedName || '',
      phone: savedPhone || '',
      carPlate: savedCarPlate || '',
      specialRequest: savedRequest || ''
    });
  }, [router]);

  useEffect(() => {
    const fetchCheckoutConfig = async () => {
      if (!branchId || items.length === 0) return;

      const calculatedSubtotal = items.reduce((sum, item) => {
        const basePrice = (item.menuItem as any).basePrice || 0;
        const customizationPrice = item.customization?.totalPriceModifier || 0;
        const itemPrice = basePrice + customizationPrice;
        return sum + (itemPrice * item.quantity);
      }, 0);

      try {
        
        const config = await orderService.getCheckoutConfig({
          branchId,
          estimatedSubtotal: calculatedSubtotal,
        });

        setServiceFee(config.platformCharge);

        setDeliveryFee(config.deliveryFee);

        setPaymentMethods({
          acceptsCard: config.availablePaymentMethods.card,
          acceptsCash: config.availablePaymentMethods.cash,
        });

        if (config.availablePaymentMethods.card) {
          setSelectedPaymentMethod('card');
        } else if (config.availablePaymentMethods.cash) {
          setSelectedPaymentMethod('cash');
        }

        const orderTypes: OrderType[] = [];
        if (config.availableOrderTypes.delivery) orderTypes.push(OrderType.DELIVERY);
        if (config.availableOrderTypes.pickup) orderTypes.push(OrderType.PICKUP);
        if (config.availableOrderTypes.dineIn) orderTypes.push(OrderType.DINE_IN);
        if (config.availableOrderTypes.driveThru) orderTypes.push(OrderType.DRIVE_THRU);
        setAvailableOrderTypes(orderTypes);

      } catch (error) {
        console.error('Error fetching checkout config:', error);
        
        setServiceFee(1); 
        setDeliveryFee(5); 
        setPaymentMethods({ acceptsCard: true, acceptsCash: true });
        setAvailableOrderTypes([OrderType.DINE_IN, OrderType.PICKUP, OrderType.DELIVERY, OrderType.DRIVE_THRU]);
      }
    };

    fetchCheckoutConfig();
  }, [branchId, items]);

  useEffect(() => {
    if (!initialValidationDone && branchId && menuId && items.length > 0 && orderType) {
      console.log('🔍 Running initial validation on page load...');
      validateOrderItems();
      setInitialValidationDone(true);
    }
  }, [branchId, menuId, items, orderType, initialValidationDone]);

  useEffect(() => {
    if (
      paymentStage === 'payment_widget' &&
      selectedPaymentMethod === 'card' &&
      orderId &&
      sessionId &&
      !paymentFormInit
    ) {
      console.log('🚀 Auto-initializing MyFatoorah widget...');
      setPaymentFormInit(true);

      setTimeout(() => {
        initializePaymentForm(sessionId, countryCode);
      }, 100);
    }
  }, [paymentStage, selectedPaymentMethod, orderId, sessionId, countryCode, paymentFormInit]);

  const getItemPrice = (item: OrderItem): number => {
    const basePrice = (item.menuItem as any).basePrice || 0;
    const customizationPrice = item.customization?.totalPriceModifier || 0;
    return basePrice + customizationPrice;
  };

  const formatMobileForPayment = (phone: string): string => {
    
    let digits = phone.replace(/\D/g, '');

    if (digits.startsWith('971')) {
      digits = digits.substring(3);
    }

    if (digits.length === 9 && digits.startsWith('5')) {
      digits = '0' + digits;
    }

    return digits.substring(0, 11);
  };

  const subtotal = items.reduce((sum, item) => {
    const itemPrice = getItemPrice(item);
    return sum + (itemPrice * item.quantity);
  }, 0);

  const [serviceFee, setServiceFee] = useState<number>(0);
  const [deliveryFee, setDeliveryFee] = useState<number>(0);

  const actualDeliveryFee = orderType === OrderType.DELIVERY ? deliveryFee : 0;

  const total = subtotal + serviceFee + actualDeliveryFee + tipAmount;

  const paymentCallback = async (data: any) => {
    console.log('💳 Payment callback data:', data);

    if (!data.isSuccess) {
      console.error('❌ Payment failed');
      alert('Payment failed. Please try again.');
      setIsProcessing(false);
      
      if (window.myfatoorah) {
        window.myfatoorah.enableCardPaymentButton();
      }
      return;
    }

    try {

      const executeResult = await paymentService.executePayment({
        sessionId: data.sessionId,
        orderId: orderId!,
        customerName: form.name,
        customerMobile: formatMobileForPayment(form.phone),
      });

      console.log('✅ Payment executed, redirecting to 3DS...');

      sessionStorage.removeItem('cartItems');

      window.location.href = executeResult.redirectUrl;
    } catch (error) {
      console.error('❌ Execute payment failed:', error);
      alert('Payment execution failed. Please try again.');
      setIsProcessing(false);
      if (window.myfatoorah) {
        window.myfatoorah.enableCardPaymentButton();
      }
    }
  };

  const initializePaymentForm = async (paymentSessionId?: string, paymentCountryCode?: string) => {
    
    const activeSessionId = paymentSessionId || sessionId;
    const activeCountryCode = paymentCountryCode || countryCode;

    console.log('🔄 Initializing payment form...', {
      hasMyFatoorah: !!window.myfatoorah,
      sessionId: activeSessionId,
      countryCode: activeCountryCode,
      total,
      containerExists: !!document.getElementById('embedded-payment')
    });

    if (!window.myfatoorah) {
      console.error('❌ MyFatoorah SDK not loaded');
      alert('Payment system not ready. Please refresh the page.');
      setIsProcessing(false);
      return;
    }

    if (!activeSessionId) {
      console.error('❌ Session ID is missing');
      alert('Payment session not initialized. Please try again.');
      setIsProcessing(false);
      return;
    }

    const container = document.getElementById('embedded-payment');
    if (!container) {
      console.error('❌ Payment container not found in DOM');
      alert('Payment form container not ready. Please try again.');
      setIsProcessing(false);
      return;
    }

    try {
      setIsProcessing(true);
      console.log('✅ Starting MyFatoorah initialization with config...');

      const formattedMobile = formatMobileForPayment(form.phone);

      const config = {
        sessionId: activeSessionId,
        countryCode: activeCountryCode,
        currencyCode: 'AED',
        amount: total,
        callback: paymentCallback,
        containerId: 'embedded-payment',
        paymentOptions: ['ApplePay', 'GooglePay', 'Card'] as ('ApplePay' | 'GooglePay' | 'Card')[],
        
        customerName: form.name,
        customerMobile: formattedMobile,
        userDefinedField: orderId, 
        settings: {
          card: {
            style: {
              hideNetworkIcons: false,
              input: {
                color: '#111827',
                fontSize: '15px',
                borderRadius: '8px',
                borderColor: '#D1D5DB',
                placeHolder: {
                  holderName: 'Name on Card',
                  cardNumber: 'Card Number',
                  expiryDate: 'MM / YY',
                  securityCode: 'CVV',
                },
              },
              button: {
                useCustomButton: false,
                textContent: 'Pay Now',
                fontSize: '16px',
                color: '#FFFFFF',
                backgroundColor: '#2563EB',
                borderRadius: '12px',
                width: '100%',
                height: '48px',
                cursor: 'pointer',
              },
              separator: {
                useCustomSeparator: false,
                textContent: 'OR',
                fontSize: '14px',
                color: '#6B7280',
                lineStyle: 'solid',
              },
            },
          },
          applePay: {
            style: {
              frameWidth: '100%',
              frameHeight: '48px',
              button: {
                height: '48px',
                color: 'white',
                borderRadius: '12px',
                borderColor: 'black',
                borderWidth: '1px',
                backgroundColor: 'black',
              },
            },
          },
          googlePay: {
            style: {
              frameWidth: '100%',
              frameHeight: '48px',
              button: {
                height: '48px',
                text: 'pay',
                borderRadius: '12px',
                color: 'black',
                language: 'en',
              },
            },
          },
        },
      };

      window.myfatoorah.init(config);
      setIsProcessing(false);
    } catch (error) {
      console.error('Error initializing payment form:', error);
      alert('Failed to load payment form. Please try again.');
      setIsProcessing(false);
    }
  };

  const validateOrderItems = async () => {
    if (!branchId || !menuId || items.length === 0 || !orderType) {
      return;
    }

    setIsValidating(true);

    try {
      const orderData = {
        branchId,
        menuId,
        customerName: form.name || 'Guest',
        customerMobile: form.phone ? `+971${form.phone}` : '+971000000000',
        carPlateNumber: form.carPlate || undefined,
        tableNumber: tableNumber || undefined,
        specialRequest: form.specialRequest || undefined,
        paymentMethod: selectedPaymentMethod || 'card',
        serviceType: orderType,
        tipAmount: tipAmount,
        items: items.map(item => ({
          menuItemId: parseInt(item.menuItem.id),
          quantity: item.quantity,
          customizations: item.customization?.selectedOptions?.map(opt => ({
            groupName: opt.groupName,
            optionName: opt.optionName,
            priceModifier: opt.priceModifier
          })) || [],
          specialInstructions: item.customization?.specialInstructions || undefined
        }))
      };

      const validation = await orderService.validateOrder(orderData);

      if (!validation.valid && validation.unavailableItems.length > 0) {
        setValidationResult(validation);
        setShowValidationModal(true);
      }
    } catch (error) {
      console.warn('Validation failed:', error);
      
    } finally {
      setIsValidating(false);
    }
  };

  const handleRemoveUnavailableItems = () => {
    if (!validationResult) return;

    const unavailableIds = validationResult.unavailableItems.map(item => item.id);
    const updatedItems = items.filter(
      item => !unavailableIds.includes(parseInt(item.menuItem.id))
    );

    setItems(updatedItems);
    sessionStorage.setItem('cartItems', JSON.stringify(updatedItems));
    setShowValidationModal(false);
    setValidationResult(null);

    if (updatedItems.length === 0) {
      alert('All items in your cart are unavailable. Redirecting to cart.');
      router.push('/cart');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || isProcessing) {
      return;
    }

    if (!orderType) {
      alert('Please select a delivery type');
      return;
    }

    if (!form.name || !form.phone) {
      alert('Please fill in your name and phone number');
      return;
    }

    if (!branchId || !menuId) {
      alert('Missing order information. Please start your order again.');
      return;
    }

    if (!selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }

    setIsProcessing(true);

    try {
      
      const orderData = {
        branchId,
        menuId,
        customerName: form.name,
        customerMobile: `+971${form.phone}`,
        carPlateNumber: form.carPlate || undefined,
        tableNumber: tableNumber || undefined,
        specialRequest: form.specialRequest || undefined,
        paymentMethod: selectedPaymentMethod,
        serviceType: orderType,
        tipAmount: tipAmount,
        items: items.map(item => ({
          menuItemId: parseInt(item.menuItem.id),
          quantity: item.quantity,
          customizations: item.customization?.selectedOptions?.map(opt => ({
            groupName: opt.groupName,
            optionName: opt.optionName,
            priceModifier: opt.priceModifier
          })) || [],
          specialInstructions: item.customization?.specialInstructions || undefined
        }))
      };

      const orderResponse = await orderService.createOrder(orderData);
      setOrderId(orderResponse.orderId);
      setServiceFee(orderResponse.serviceFee || 0);

      if (selectedPaymentMethod === 'cash') {
        
        sessionStorage.removeItem('cartItems');

        router.push(`/order/${orderResponse.orderId}`);
        return;
      }

      const paymentResponse = await paymentService.initiatePayment();
      setSessionId(paymentResponse.sessionId);
      setCountryCode(paymentResponse.countryCode);

      setPaymentStage('payment_widget');
      setIsProcessing(false);

    } catch (error) {
      console.error('Error processing order:', error);
      alert('Failed to process order. Please try again.');
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return null; 
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <div className="sticky top-0 bg-white z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            <button
              onClick={() => router.back()}
              className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex-1 text-center">
              <h1 className="text-lg font-semibold text-gray-900">Checkout</h1>
            </div>

            {}
            {tableNumber && orderType === OrderType.DINE_IN ? (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200 flex-shrink-0">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{tCommon('table')} {tableNumber}</span>
              </div>
            ) : (
              <div className="w-10 h-10"></div>
            )}
          </div>
        </div>
      </div>

      {}
      {paymentError && (
        <div className="bg-red-50 border-b border-red-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm text-red-700 flex-1">{paymentError}</p>
              <button
                type="button"
                onClick={() => setPaymentError(null)}
                className="flex-shrink-0 text-red-500 hover:text-red-700"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
        <form onSubmit={handleSubmit}>
          {}
          {paymentStage === 'amount_selection' && (
            <>
              {}
              {flags.checkout.showOrderTypeSelection && (
            <div className="mb-5">
              <div className="bg-gray-50 rounded-lg px-4 py-2.5 border border-gray-200">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-600">This is a</span>
                  <select
                    value={orderType || ''}
                    onChange={(e) => {
                      const selectedType = e.target.value as OrderType;
                      setOrderType(selectedType);
                      sessionStorage.setItem('orderType', selectedType);

                      if (selectedType !== OrderType.DINE_IN) {
                        setTableNumber(null);
                        sessionStorage.removeItem('tableNumber');
                      }
                    }}
                    className="px-3 py-1.5 border border-gray-300 rounded-md bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {!orderType && <option value="">Select type</option>}
                    {availableOrderTypes.map((type) => {
                      const config = ORDER_TYPE_CONFIG[type];
                      if (!config) return null;
                      return (
                        <option key={type} value={type}>
                          {config.icon} {config.label}
                        </option>
                      );
                    })}
                  </select>
                  <span className="text-gray-600">order</span>
                </div>
                {!orderType && (
                  <p className="mt-2 text-xs text-amber-600">
                    ⚠️ Please select a delivery type to continue
                  </p>
                )}
              </div>
            </div>
          )}

          {}
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Order Summary</h2>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="space-y-2.5">
                <div className="flex justify-between text-base">
                  <span className="text-gray-600">Subtotal ({items.length} item{items.length !== 1 ? 's' : ''})</span>
                  <span className="text-gray-900 font-medium"><Price amount={subtotal} /></span>
                </div>

                {serviceFee > 0 && (
                  <div className="flex justify-between text-base">
                    <span className="text-gray-600">Platform Charge</span>
                    <span className="text-gray-900 font-medium"><Price amount={serviceFee} /></span>
                  </div>
                )}

                {actualDeliveryFee > 0 && (
                  <div className="flex justify-between text-base">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="text-gray-900 font-medium"><Price amount={actualDeliveryFee} /></span>
                  </div>
                )}

                {tipAmount > 0 && (
                  <div className="flex justify-between text-base">
                    <span className="text-gray-600">Tip</span>
                    <span className="text-gray-900 font-medium"><Price amount={tipAmount} /></span>
                  </div>
                )}

                <div className="h-px bg-gray-200 my-1.5"></div>

                <div className="flex justify-between text-lg font-bold">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900"><Price amount={total} /></span>
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="mb-5">
            <h3 className="text-base font-semibold text-gray-900 mb-2.5">Add a Tip</h3>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-sm text-gray-600 mb-3">Show your appreciation for great service</p>

              {}
              <div className="grid grid-cols-4 gap-2.5 mb-3">
                {[0, 5, 10, 15].map((percentage) => {
                  const amount = (subtotal * percentage) / 100;
                  const isSelected = !showCustomTip && tipAmount === amount;

                  return (
                    <button
                      key={percentage}
                      type="button"
                      onClick={() => {
                        setShowCustomTip(false);
                        setTipAmount(amount);
                        setCustomTipAmount('');
                      }}
                      className={`py-2.5 px-2 rounded-lg border-2 font-medium transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50 text-blue-600'
                          : 'border-gray-200 hover:border-gray-300 text-gray-900'
                      }`}
                    >
                      <div className="text-sm">{percentage}%</div>
                      {percentage > 0 && (
                        <div className="text-xs text-gray-500 mt-0.5"><Price amount={amount} /></div>
                      )}
                    </button>
                  );
                })}
              </div>

              {}
              <button
                type="button"
                onClick={() => setShowCustomTip(true)}
                className={`w-full py-2.5 px-3 rounded-lg border-2 font-medium transition-all text-sm ${
                  showCustomTip
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 hover:border-gray-300 text-gray-900'
                }`}
              >
                Custom Amount
              </button>

              {showCustomTip && (
                <div className="mt-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Enter custom tip amount
                  </label>
                  <div className="flex items-center">
                    <span className="inline-flex items-center px-3 py-2.5 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-700 text-sm font-medium">
                      <span className="dirham-symbol">{DIRHAM_SYMBOL}</span>
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={customTipAmount}
                      onChange={(e) => {
                        setCustomTipAmount(e.target.value);
                        setTipAmount(parseFloat(e.target.value) || 0);
                      }}
                      className="flex-1 px-3 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-base text-gray-900"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {}
          {paymentMethods && (paymentMethods.acceptsCard || paymentMethods.acceptsCash) && (
            <div className="mb-5">
              <h3 className="text-base font-semibold text-gray-900 mb-2.5">Payment Method</h3>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="space-y-3">
                  {paymentMethods.acceptsCard && (
                    <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPaymentMethod === 'card'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={selectedPaymentMethod === 'card'}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value as 'card')}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <div className="ml-3 flex-1">
                        <div className="flex items-center">
                          <span className="text-xl mr-2.5">💳</span>
                          <div>
                            <p className="font-medium text-gray-900 text-base">Credit/Debit Card</p>
                            <p className="text-xs text-gray-600">Pay securely with your card via MyFatoorah</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  )}

                  {paymentMethods.acceptsCash && (
                    <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPaymentMethod === 'cash'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={selectedPaymentMethod === 'cash'}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value as 'cash')}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <div className="ml-3 flex-1">
                        <div className="flex items-center">
                          <span className="text-xl mr-2.5">💵</span>
                          <div>
                            <p className="font-medium text-gray-900 text-base">Cash</p>
                            <p className="text-xs text-gray-600">Pay with cash when you collect your order</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  )}
                </div>
              </div>
            </div>
          )}

              {}
              <div className="mb-20 lg:mb-6">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <button
                    type="submit"
                    disabled={items.length === 0 || isProcessing || !selectedPaymentMethod || !orderType}
                    className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2.5 font-medium text-base transition-all ${
                      items.length > 0 && !isProcessing && selectedPaymentMethod && orderType
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>{selectedPaymentMethod === 'cash' ? 'Place Order' : 'Proceed to Payment'}</span>
                        <span className="font-semibold"><Price amount={total} /></span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          {}
          {paymentStage === 'payment_widget' && (
            <>
              {}
              <div className="mb-5">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-700 font-medium mb-1">Order Total (Locked)</p>
                      <p className="text-xs text-blue-600">
                        {items.length} item{items.length !== 1 ? 's' : ''} • {ORDER_TYPE_CONFIG[orderType!]?.label || 'Order'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-900"><Price amount={total} /></p>
                      {tipAmount > 0 && (
                        <p className="text-xs text-blue-600">Includes <Price amount={tipAmount} /> tip</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {}
              <div className="mb-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2.5">Payment Information</h3>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-4">
                      Select your preferred payment method below
                    </p>
                  </div>

                  {}
                  <div id="embedded-payment" className="min-h-[400px]">
                    {!paymentFormInit && (
                      <div className="flex items-center justify-center h-[400px]">
                        <div className="text-center">
                          <svg className="animate-spin h-10 w-10 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <p className="text-gray-600">Loading payment form...</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span>Secured by MyFatoorah</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </form>
      </div>

      {}
      {showValidationModal && validationResult && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl">
            {}
            <div className="flex items-start mb-3">
              <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Some Items Are Unavailable
                </h3>
                <p className="text-sm text-gray-600">
                  The following items in your cart are no longer available:
                </p>
              </div>
            </div>

            {}
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <ul className="space-y-1.5">
                {validationResult.unavailableItems.map((item) => (
                  <li key={item.id} className="flex items-center text-sm text-gray-800">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2.5"></span>
                    <span className="font-medium">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {}
            <div className="space-y-2.5">
              <button
                onClick={handleRemoveUnavailableItems}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-base"
              >
                Remove Items & Continue
              </button>
              <button
                onClick={() => {
                  setShowValidationModal(false);
                  setValidationResult(null);
                  router.push('/cart');
                }}
                className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors text-base"
              >
                Go Back to Cart
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
