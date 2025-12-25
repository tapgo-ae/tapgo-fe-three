'use client';

import { useState } from 'react';
import { Order } from '@/services/order.service';
import { Price } from '@/components/Price';

interface OrderDetailsCollapsibleProps {
  order: Order;
}

export function OrderDetailsCollapsible({ order }: OrderDetailsCollapsibleProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getGoogleMapsUrl = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  };

  return (
    <div className="bg-gray-50 rounded-xl border border-gray-200">
      {}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-100 transition-colors rounded-xl"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">📄</span>
          <div className="text-left">
            <p className="text-sm text-gray-600">Ref ID: {order.id || order.orderNumber}</p>
            <p className="text-xs text-gray-500">
              {order.createdAt ? new Date(order.createdAt).toLocaleString() : '20/06/2025, 17:59'}
            </p>
          </div>
        </div>
        <svg
          className={`w-6 h-6 text-gray-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {}
      {isExpanded && (
        <div className="px-4 pb-4 space-y-6" style={{
          animation: 'slideDown 0.3s ease-out forwards'
        }}>
          {}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Order Items</h3>
            <div className="space-y-3">
              {order.items.map((item) => {
                const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
                return (
                  <div key={item.id} className="bg-white p-3 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{item.itemName}</p>
                        <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900 text-sm">
                          <Price amount={price * item.quantity} />
                        </p>
                        <p className="text-xs text-gray-500">
                          <Price amount={price} /> each
                        </p>
                      </div>
                    </div>
                    {}
                    {item.customizations && item.customizations.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">Customizations:</p>
                        <ul className="text-xs text-gray-700 space-y-0.5">
                          {item.customizations.map((cust, idx) => (
                            <li key={idx} className="flex justify-between">
                              <span>• {cust.groupName}: {cust.optionName}</span>
                              {cust.priceModifier > 0 && (
                                <span className="text-gray-500">+<Price amount={cust.priceModifier} /></span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {}
                    {item.specialInstructions && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">Special Instructions:</p>
                        <p className="text-xs text-gray-700 italic">&quot;{item.specialInstructions}&quot;</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {}
          <div className="bg-white p-3 rounded-lg">
            <div className="space-y-2">
              {order.subtotal && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">
                    <Price amount={order.subtotal} />
                  </span>
                </div>
              )}
              {order.serviceFee && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Service Fee</span>
                  <span className="text-gray-900">
                    <Price amount={order.serviceFee} />
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-gray-200">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-gray-900 text-lg">
                  <Price amount={typeof order.totalAmount === 'number' ? order.totalAmount : parseFloat(order.totalAmount) || 0} />
                </span>
              </div>
            </div>
          </div>

          {}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Customer Information</h3>
            <div className="bg-white p-3 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Name</span>
                <span className="text-gray-900 font-medium">{order.customerName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Phone</span>
                <a href={`tel:${order.customerMobile}`} className="text-blue-600 hover:text-blue-700 font-medium">
                  {order.customerMobile}
                </a>
              </div>
              {order.carPlateNumber && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Car Plate</span>
                  <span className="text-gray-900 font-medium">{order.carPlateNumber}</span>
                </div>
              )}
              {order.specialRequest && (
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-xs text-gray-600 mb-1">Special Request</p>
                  <p className="text-sm text-gray-900">{order.specialRequest}</p>
                </div>
              )}
            </div>
          </div>

          {}
          {(order.restaurantName || order.restaurantAddress || order.restaurantPhone) && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Restaurant Information</h3>
              <div className="bg-white p-3 rounded-lg space-y-2">
                {order.restaurantName && (
                  <div className="flex items-start gap-2">
                    <span className="text-lg mt-0.5">🏪</span>
                    <div className="flex-1">
                      <p className="text-xs text-gray-600">Restaurant</p>
                      <p className="text-sm font-medium text-gray-900">{order.restaurantName}</p>
                    </div>
                  </div>
                )}
                {order.restaurantAddress && (
                  <div className="flex items-start gap-2">
                    <span className="text-lg mt-0.5">📍</span>
                    <div className="flex-1">
                      <p className="text-xs text-gray-600 mb-1">Address</p>
                      <p className="text-sm text-gray-900 mb-2">{order.restaurantAddress}</p>
                      <a
                        href={getGoogleMapsUrl(order.restaurantAddress)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-md text-xs font-medium transition-colors"
                      >
                        <span>View on Map</span>
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                )}
                {order.restaurantPhone && (
                  <div className="flex items-start gap-2">
                    <span className="text-lg mt-0.5">📞</span>
                    <div className="flex-1">
                      <p className="text-xs text-gray-600">Phone</p>
                      <a
                        href={`tel:${order.restaurantPhone}`}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {order.restaurantPhone}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Payment Information</h3>
            <div className="bg-white p-3 rounded-lg space-y-2">
              {order.paymentMethod && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Method</span>
                  <div className="flex items-center gap-2">
                    {order.paymentMethod === 'cash' && <span className="text-lg">💵</span>}
                    {order.paymentMethod === 'card' && <span className="text-lg">💳</span>}
                    <span className="text-gray-900 font-medium capitalize">{order.paymentMethod}</span>
                  </div>
                </div>
              )}
              {order.paymentStatus && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Status</span>
                  <span className={`font-medium capitalize ${
                    order.paymentStatus === 'paid' ? 'text-green-600' :
                    order.paymentStatus === 'pending' ? 'text-yellow-600' :
                    order.paymentStatus === 'failed' ? 'text-red-600' :
                    'text-gray-900'
                  }`}>
                    {order.paymentStatus === 'paid' && '✅ '}
                    {order.paymentStatus}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 2000px;
          }
        }
      `}} />
    </div>
  );
}
