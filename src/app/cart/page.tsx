'use client';

import type { OrderItem } from '@/types';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { OrderType, ORDER_TYPE_CONFIG, isValidOrderType } from '@/types/orderTypes';
import { Price } from '@/components/Price';
import { useTranslations } from 'next-intl';
import { getFeatureFlags } from '@/utils/feature-flags';

export default function CartPage() {
  const router = useRouter();
  const t = useTranslations('cart');
  const tCommon = useTranslations('common');
  const flags = getFeatureFlags();
  const [items, setItems] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType | null>(null);
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [expandedCustomizations, setExpandedCustomizations] = useState<Set<string>>(new Set());

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [carPlate, setCarPlate] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');

  const [errors, setErrors] = useState<{
    customerName?: string;
    customerPhone?: string;
  }>({});

  const getMenuUrl = () => {
    const restaurantId = sessionStorage.getItem('currentRestaurantId');
    const branchId = sessionStorage.getItem('currentBranchId');
    const menuId = sessionStorage.getItem('currentMenuId');
    const savedOrderType = sessionStorage.getItem('orderType');
    const savedTableNumber = sessionStorage.getItem('tableNumber');

    if (restaurantId && branchId && menuId) {
      let url = `/restaurants/${restaurantId}/branches/${branchId}/menus/${menuId}`;
      const params = new URLSearchParams();
      if (savedOrderType) params.set('orderType', savedOrderType);
      if (savedTableNumber) params.set('t', savedTableNumber);
      if (params.toString()) url += `?${params.toString()}`;
      return url;
    }
    return '/restaurants'; 
  };

  useEffect(() => {
    document.title = 'Cart - TapGo';
  }, []);

  useEffect(() => {
    const savedItems = sessionStorage.getItem('cartItems');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }

    const savedOrderType = sessionStorage.getItem('orderType');
    if (savedOrderType && isValidOrderType(savedOrderType)) {
      setOrderType(savedOrderType as OrderType);
    }

    const savedTableNumber = sessionStorage.getItem('tableNumber');
    if (savedTableNumber) {
      setTableNumber(savedTableNumber);
    }

    const savedName = sessionStorage.getItem('customerName');
    if (savedName) setCustomerName(savedName);

    const savedPhone = sessionStorage.getItem('customerPhone');
    if (savedPhone) setCustomerPhone(savedPhone);

    const savedRequest = sessionStorage.getItem('specialRequest');
    if (savedRequest) setSpecialRequest(savedRequest);

    const savedCarPlate = sessionStorage.getItem('carPlate');
    if (savedCarPlate) setCarPlate(savedCarPlate);
  }, []);

  const updateQuantity = (itemIndex: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      
      const updatedItems = items.filter((_, index) => index !== itemIndex);
      setItems(updatedItems);
      sessionStorage.setItem('cartItems', JSON.stringify(updatedItems));
    } else {
      
      const updatedItems = [...items];
      updatedItems[itemIndex].quantity = newQuantity;
      setItems(updatedItems);
      sessionStorage.setItem('cartItems', JSON.stringify(updatedItems));
    }
  };

  const toggleCustomization = (cartItemId: string) => {
    setExpandedCustomizations(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cartItemId)) {
        newSet.delete(cartItemId);
      } else {
        newSet.add(cartItemId);
      }
      return newSet;
    });
  };

  const getItemPrice = (item: OrderItem): number => {
    const basePrice = (item.menuItem as any).basePrice || 0;
    const customizationPrice = item.customization?.totalPriceModifier || 0;
    return basePrice + customizationPrice;
  };

  const total = items.reduce((sum, item) => {
    const itemPrice = getItemPrice(item);
    return sum + (itemPrice * item.quantity);
  }, 0);

  const handleProceedToCheckout = () => {
    if (items.length === 0) {
      return;
    }

    const newErrors: { customerName?: string; customerPhone?: string } = {};

    if (!customerName.trim()) {
      newErrors.customerName = 'Please enter your name';
    }

    if (!customerPhone.trim()) {
      newErrors.customerPhone = 'Please enter your phone number';
    } else if (customerPhone.trim().length < 8) {
      newErrors.customerPhone = 'Please enter a valid phone number';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    sessionStorage.setItem('customerName', customerName);
    sessionStorage.setItem('customerPhone', customerPhone);
    sessionStorage.setItem('carPlate', carPlate);
    sessionStorage.setItem('specialRequest', specialRequest);

    router.push('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <div className="sticky top-0 bg-white z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            <button
              onClick={() => {
                if (items.length === 0) {
                  router.push(getMenuUrl());
                } else {
                  router.back();
                }
              }}
              className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex-1 text-center">
              <h1 className="text-lg font-semibold text-gray-900">{t('title')}</h1>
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-4">
        {}
        <div className="mb-3">

          {items.length === 0 ? (
            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5-5M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1.5">{t('empty')}</h3>
              <p className="text-sm text-gray-500 mb-5">{t('emptyDesc')}</p>
              <button
                onClick={() => router.push(getMenuUrl())}
                className="inline-flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-base gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {t('continueShopping')}
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="space-y-2">
                {items.map((item, index) => (
                  <div key={item.cartItemId || item.menuItem.id} className="flex items-center gap-2 py-1.5">
                      {item.menuItem.image && (
                        <div className="flex-shrink-0">
                          <Image
                            src={item.menuItem.image}
                            alt={item.menuItem.name}
                            width={56}
                            height={56}
                            className="rounded-md object-cover"
                          />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 mr-2">
                        {}
                        <h3 className="text-gray-900 font-medium text-sm">{item.menuItem.name}</h3>

                        {}
                        {item.customization && (item.customization.selectedOptions.length > 0 || item.customization.specialInstructions) && (
                          <div className="mt-0.5">
                            {}
                            <button
                              onClick={() => toggleCustomization(item.cartItemId || item.menuItem.id.toString())}
                              className="flex items-center gap-1 px-1.5 py-0.5 bg-gray-50 rounded border border-gray-200 hover:bg-gray-100 transition-colors"
                            >
                              <p className="text-xs font-normal text-gray-600">
                                Customizations ({item.customization.selectedOptions.length + (item.customization.specialInstructions ? 1 : 0)})
                              </p>
                              <svg
                                className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${
                                  expandedCustomizations.has(item.cartItemId || item.menuItem.id.toString())
                                    ? 'rotate-180'
                                    : ''
                                }`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>

                            {}
                            {expandedCustomizations.has(item.cartItemId || item.menuItem.id.toString()) && (
                              <div className="mt-0.5 p-1.5 bg-gray-50 rounded border border-gray-200 space-y-0.5">
                                {item.customization.selectedOptions.map((option, optIdx) => (
                                  <div key={`${option.groupId}-${option.optionId}-${optIdx}`} className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600 text-xs">
                                      • {option.groupName}: <span className="font-medium text-gray-800">{option.optionName}</span>
                                    </span>
                                    {option.priceModifier !== 0 && (
                                      <span className="text-xs font-medium text-gray-600">
                                        {option.priceModifier > 0 ? '+' : ''}<Price amount={option.priceModifier} />
                                      </span>
                                    )}
                                  </div>
                                ))}
                                {item.customization.specialInstructions && (
                                  <div className="mt-0.5 text-xs">
                                    <span className="text-gray-600">• Note: <span className="italic text-gray-700">{item.customization.specialInstructions}</span></span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {}
                      <div className="flex items-center justify-center gap-1 flex-shrink-0 mr-3">
                        <button
                          onClick={() => updateQuantity(index, item.quantity - 1)}
                          className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                        >
                          <span className="text-sm text-gray-600 font-medium">−</span>
                        </button>
                        <span className="w-6 text-center font-semibold text-gray-900 text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(index, item.quantity + 1)}
                          className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors"
                        >
                          <span className="text-sm text-blue-600 font-medium">+</span>
                        </button>
                      </div>

                      {}
                      <div className="flex-shrink-0 min-w-[60px] text-right">
                        {(() => {
                          const itemPrice = getItemPrice(item);
                          const totalPrice = itemPrice * item.quantity;
                          return (
                            <span className="font-bold text-gray-900 text-sm"><Price amount={totalPrice} /></span>
                          );
                        })()}
                      </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {}
        {items.length > 0 && (
          <div className="mb-3">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('specialInstructions')}
              </label>
              <textarea
                placeholder={t('specialInstructionsPlaceholder')}
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-gray-900 bg-white"
                rows={2}
              />
            </div>
          </div>
        )}

        {}
        {items.length > 0 && (
          <div className="mb-24 lg:mb-8">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="space-y-2.5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('customerName')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) {
                        setErrors(prev => ({ ...prev, customerName: undefined }));
                      }
                    }}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 bg-white text-sm text-gray-900 ${
                      errors.customerName
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                        : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
                    }`}
                    placeholder={t('customerNamePlaceholder')}
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-red-600">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('phoneNumber')} <span className="text-red-500">*</span>
                  </label>
                  <div className="flex">
                    <span className={`inline-flex items-center px-2.5 rounded-l-lg border border-r-0 bg-gray-50 text-gray-700 text-xs font-medium ${
                      errors.customerPhone ? 'border-red-500' : 'border-gray-300'
                    }`}>
                      🇦🇪 +971
                    </span>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (errors.customerPhone) {
                          setErrors(prev => ({ ...prev, customerPhone: undefined }));
                        }
                      }}
                      className={`flex-1 px-3 py-2 border rounded-r-lg focus:outline-none focus:ring-2 bg-white text-sm text-gray-900 ${
                        errors.customerPhone
                          ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                          : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
                      }`}
                      placeholder="50 123 4567"
                    />
                  </div>
                  {errors.customerPhone && (
                    <p className="mt-1 text-xs text-red-600">{errors.customerPhone}</p>
                  )}
                </div>

                {}
                {orderType === OrderType.DRIVE_THRU && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Car Plate Number <span className="text-gray-500 text-xs">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={carPlate}
                      onChange={(e) => setCarPlate(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm text-gray-900"
                      placeholder="e.g., A-12345"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <button
              onClick={handleProceedToCheckout}
              className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-base transition-all shadow-sm flex items-center justify-between"
            >
              <span>{tCommon('proceedToCheckout')}</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold"><Price amount={total} /></span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
