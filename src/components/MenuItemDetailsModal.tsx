'use client';

import { useState, useEffect } from 'react';
import {
  ItemCustomizations,
  CustomizationGroup,
  CustomizationOption,
  CustomerCustomization,
  SelectedOption,
} from '@/types/customization';
import { Price } from './Price';

interface ItemData {
  id: number;
  name: string;
  description?: string;
  price: number | string;
  imageUrl?: string;
  allergens?: string[];
  ingredients?: string;
  calories?: number;
  dietaryLabels?: string[];
  tags?: string[];
  spicyLevel?: number;
  preparationTime?: number;
  isAvailable?: boolean;
}

interface ExistingCartItem {
  cartItemId: string;
  menuItem: any;
  quantity: number;
  customization?: CustomerCustomization;
}

interface MenuItemDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ItemData;
  customizations: ItemCustomizations;
  onAddToCart: (customization: CustomerCustomization) => void;
  isBranchOpen?: boolean;
  
  existingCartItems?: ExistingCartItem[];
  onUpdateCartItemQuantity?: (cartItemId: string, newQuantity: number) => void;
}

export default function MenuItemDetailsModal({
  isOpen,
  onClose,
  item,
  customizations,
  onAddToCart,
  isBranchOpen = true,
  existingCartItems = [],
  onUpdateCartItemQuantity,
}: MenuItemDetailsModalProps) {
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<number, string>>({});

  const basePrice = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;

  const formatCustomizationSummary = (customization?: CustomerCustomization): string => {
    if (!customization || !customization.selectedOptions || customization.selectedOptions.length === 0) {
      return '';
    }
    return customization.selectedOptions.map(opt => opt.optionName).join(', ');
  };

  const getCartItemPrice = (cartItem: ExistingCartItem): number => {
    const itemBasePrice = cartItem.menuItem?.basePrice || basePrice;
    const customizationPrice = cartItem.customization?.totalPriceModifier || 0;
    return (itemBasePrice + customizationPrice) * cartItem.quantity;
  };

  const totalItemsInCart = existingCartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (isOpen) {
      const defaults: SelectedOption[] = [];
      customizations.groups.forEach((group) => {
        if (group.type === 'radio') {
          const defaultOption = group.options.find((opt) => opt.isDefault) || group.options[0];
          if (defaultOption) {
            defaults.push({
              groupId: group.id,
              groupName: group.name,
              optionId: defaultOption.id,
              optionName: defaultOption.name,
              priceModifier: defaultOption.priceModifier,
            });
          }
        }
      });
      setSelectedOptions(defaults);
      setSpecialInstructions('');
      setValidationErrors({});
    }
  }, [isOpen, customizations]);

  const handleRadioChange = (group: CustomizationGroup, option: CustomizationOption) => {
    setSelectedOptions((prev) => {
      
      const filtered = prev.filter((s) => s.groupId !== group.id);
      
      return [
        ...filtered,
        {
          groupId: group.id,
          groupName: group.name,
          optionId: option.id,
          optionName: option.name,
          priceModifier: option.priceModifier,
        },
      ];
    });
    
    setValidationErrors((prev) => {
      const updated = { ...prev };
      delete updated[group.id];
      return updated;
    });
  };

  const handleCheckboxChange = (group: CustomizationGroup, option: CustomizationOption, checked: boolean) => {
    setSelectedOptions((prev) => {
      if (checked) {
        
        const currentGroupSelections = prev.filter((s) => s.groupId === group.id);
        if (group.maxSelections && currentGroupSelections.length >= group.maxSelections) {
          return prev; 
        }
        
        return [
          ...prev,
          {
            groupId: group.id,
            groupName: group.name,
            optionId: option.id,
            optionName: option.name,
            priceModifier: option.priceModifier,
          },
        ];
      } else {
        
        return prev.filter((s) => !(s.groupId === group.id && s.optionId === option.id));
      }
    });
    
    setValidationErrors((prev) => {
      const updated = { ...prev };
      delete updated[group.id];
      return updated;
    });
  };

  const isOptionSelected = (groupId: number, optionId: number): boolean => {
    return selectedOptions.some((s) => s.groupId === groupId && s.optionId === optionId);
  };

  const getGroupSelectionCount = (groupId: number): number => {
    return selectedOptions.filter((s) => s.groupId === groupId).length;
  };

  const calculateTotalPriceModifier = (): number => {
    return selectedOptions.reduce((sum, option) => sum + option.priceModifier, 0);
  };

  const calculateTotalPrice = (): number => {
    return basePrice + calculateTotalPriceModifier();
  };

  const validateSelections = (): boolean => {
    const errors: Record<number, string> = {};
    let isValid = true;

    customizations.groups.forEach((group) => {
      const groupSelections = selectedOptions.filter((s) => s.groupId === group.id);
      const selectionCount = groupSelections.length;

      if (group.required && selectionCount === 0) {
        errors[group.id] = `Please select at least one ${group.name.toLowerCase()}`;
        isValid = false;
      }

      if (group.minSelections && selectionCount < group.minSelections) {
        errors[group.id] = `Please select at least ${group.minSelections} option(s)`;
        isValid = false;
      }

      if (group.maxSelections && selectionCount > group.maxSelections) {
        errors[group.id] = `You can select up to ${group.maxSelections} option(s) only`;
        isValid = false;
      }
    });

    setValidationErrors(errors);
    return isValid;
  };

  const handleAddToCart = () => {
    if (!validateSelections()) {
      return;
    }

    const customization: CustomerCustomization = {
      itemId: item.id,
      selectedOptions,
      specialInstructions: specialInstructions.trim() || undefined,
      totalPriceModifier: calculateTotalPriceModifier(),
    };

    onAddToCart(customization);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
      <div
        className="bg-white rounded-t-3xl sm:rounded-2xl w-full sm:max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up sm:animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {}
        <div className="relative">
          {item.imageUrl ? (
            <div className="relative h-64 sm:h-80 bg-gray-200">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              {}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

              {}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full transition-colors shadow-lg"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">{item.name}</h2>
                <div className="flex items-center gap-3 flex-wrap">
                  {item.preparationTime && (
                    <span className="inline-flex items-center px-2 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                      ⏱️ {item.preparationTime} min
                    </span>
                  )}
                  {item.calories && item.calories > 0 && (
                    <span className="inline-flex items-center px-2 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                      🔥 {item.calories} cal
                    </span>
                  )}
                  {item.spicyLevel && item.spicyLevel > 0 && (
                    <span className="inline-flex items-center px-2 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                      🌶️ Spicy
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 h-48 flex items-center justify-center">
              {}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full transition-colors shadow-lg"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="text-center px-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{item.name}</h2>
                {item.preparationTime && (
                  <span className="inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-white text-sm">
                    ⏱️ {item.preparationTime} min
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          {}
          {existingCartItems.length > 0 && (
            <div className="mb-6 bg-blue-50 rounded-xl border border-blue-200 overflow-hidden">
              <div className="px-4 py-3 bg-blue-100 border-b border-blue-200">
                <h3 className="font-semibold text-blue-900 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  In Your Cart ({totalItemsInCart})
                </h3>
              </div>
              <div className="divide-y divide-blue-200">
                {existingCartItems.map((cartItem) => (
                  <div key={cartItem.cartItemId} className="px-4 py-3 flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-blue-900 font-medium truncate">
                        {cartItem.customization ? formatCustomizationSummary(cartItem.customization) || 'Default' : 'No customizations'}
                      </div>
                      {cartItem.customization?.specialInstructions && (
                        <div className="text-xs text-blue-700 mt-0.5 truncate">
                          Note: {cartItem.customization.specialInstructions}
                        </div>
                      )}
                      <div className="text-sm text-blue-800 font-semibold mt-1">
                        <Price amount={getCartItemPrice(cartItem)} />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateCartItemQuantity?.(cartItem.cartItemId, cartItem.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-white border border-blue-300 text-blue-700 flex items-center justify-center hover:bg-blue-100 transition-colors font-bold text-lg"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-semibold text-blue-900">{cartItem.quantity}</span>
                      <button
                        onClick={() => onUpdateCartItemQuantity?.(cartItem.cartItemId, cartItem.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors font-bold text-lg"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {}
          {existingCartItems.length > 0 && customizations.groups.length > 0 && (
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-gray-50 px-4 text-sm text-gray-500 font-medium">Add Another</span>
              </div>
            </div>
          )}

          {}
          <div className="mb-6">
            {}
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-gray-600">Base Price</span>
              <span className="text-2xl font-bold text-gray-900">
                <Price amount={basePrice} />
              </span>
            </div>

            {}
            {item.description && (
              <div className="mb-4">
                <p className="text-gray-700 text-xs leading-relaxed">{item.description}</p>
              </div>
            )}

            {}
            {item.dietaryLabels && item.dietaryLabels.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {item.dietaryLabels && item.dietaryLabels.includes('gluten-free') && (
                  <span className="inline-flex items-center px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                    🌾 Gluten-Free
                  </span>
                )}
                {item.dietaryLabels && item.dietaryLabels.includes('bestseller') && (
                  <span className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    ⭐ Bestseller
                  </span>
                )}
                {item.dietaryLabels && item.dietaryLabels.includes('new') && (
                  <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    ✨ New
                  </span>
                )}
              </div>
            )}

            {}
            {item.allergens && item.allergens.length > 0 && (
              <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">⚠️</span>
                  <div className="flex-1">
                    <h4 className="text-red-800 font-semibold mb-1">Allergen Warning</h4>
                    <p className="text-red-700 text-sm">
                      Contains: {item.allergens.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {}
            {item.ingredients && item.ingredients.trim() && (
              <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="text-gray-900 font-semibold mb-2 flex items-center gap-2">
                  <span className="text-lg">🥘</span>
                  Ingredients
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.ingredients}
                </p>
              </div>
            )}
          </div>

          {}
          {customizations.groups.length > 0 && (
            <div className="border-t border-gray-200 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mt-6 mb-4">Customize Your Order</h3>
            </div>
          )}

          {}
          {customizations.groups.map((group) => (
            <div key={group.id} className="mb-6 last:mb-2">
              {}
              <div className="mb-3">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  {group.name}
                  {group.required && <span className="ml-2 text-red-500 text-sm">*</span>}
                </h3>
                {group.description && (
                  <p className="text-sm text-gray-600 mt-1">{group.description}</p>
                )}
                {group.maxSelections && group.type === 'checkbox' && (
                  <p className="text-xs text-gray-500 mt-1">
                    Select up to {group.maxSelections} options
                    {getGroupSelectionCount(group.id) > 0 &&
                      ` (${getGroupSelectionCount(group.id)} selected)`}
                  </p>
                )}
                {validationErrors[group.id] && (
                  <p className="text-sm text-red-500 mt-1">{validationErrors[group.id]}</p>
                )}
              </div>

              {}
              <div className="space-y-2">
                {group.options.map((option) => {
                  const isSelected = isOptionSelected(group.id, option.id);
                  const isDisabled =
                    group.type === 'checkbox' &&
                    !isSelected &&
                    !!group.maxSelections &&
                    getGroupSelectionCount(group.id) >= group.maxSelections;

                  return (
                    <label
                      key={option.id}
                      className={`flex items-center justify-between p-3 sm:p-4 border rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : isDisabled
                          ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center flex-1 min-w-0">
                        {}
                        <input
                          type={group.type === 'radio' ? 'radio' : 'checkbox'}
                          name={`group-${group.id}`}
                          checked={isSelected}
                          disabled={isDisabled}
                          onChange={(e) => {
                            if (group.type === 'radio') {
                              handleRadioChange(group, option);
                            } else {
                              handleCheckboxChange(group, option, e.target.checked);
                            }
                          }}
                          className={`w-5 h-5 ${
                            group.type === 'radio' ? 'rounded-full' : 'rounded'
                          } border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 flex-shrink-0 cursor-pointer`}
                          style={{ accentColor: '#2563eb' }}
                        />

                        {}
                        <span
                          className={`ml-3 text-sm sm:text-base font-medium ${
                            isDisabled ? 'text-gray-400' : 'text-gray-900'
                          }`}
                        >
                          {option.name}
                        </span>
                      </div>

                      {}
                      {option.priceModifier !== 0 && (
                        <span
                          className={`ml-3 text-sm sm:text-base font-semibold flex-shrink-0 ${
                            isDisabled
                              ? 'text-gray-400'
                              : option.priceModifier > 0
                              ? 'text-green-600'
                              : 'text-blue-600'
                          }`}
                        >
                          {option.priceModifier > 0 ? '+' : ''}<Price amount={option.priceModifier} />
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          {}
          <div className="mb-4">
            <label htmlFor="special-instructions" className="block text-sm font-semibold text-gray-900 mb-2">
              Special Instructions (Optional)
            </label>
            <textarea
              id="special-instructions"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Any special requests? (e.g., no salt, extra napkins)"
              rows={3}
              maxLength={200}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm text-gray-900 bg-white"
            />
            <p className="text-xs text-gray-500 mt-1">{specialInstructions.length}/200 characters</p>
          </div>
        </div>

        {}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 sm:p-6">
          {!isBranchOpen ? (
            <button
              disabled
              className="w-full py-4 px-6 rounded-xl flex items-center justify-center text-white font-semibold text-base sm:text-lg bg-gray-400 cursor-not-allowed"
            >
              <span>Branch is Closed</span>
            </button>
          ) : item.isAvailable === false ? (
            <button
              disabled
              className="w-full py-4 px-6 rounded-xl flex items-center justify-center text-white font-semibold text-base sm:text-lg bg-gray-400 cursor-not-allowed"
            >
              <span>Sold Out</span>
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              className="w-full py-4 px-6 rounded-xl flex items-center justify-between text-white font-semibold text-base sm:text-lg bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg"
            >
              <span>Add to Cart</span>
              <Price amount={calculateTotalPrice()} />
            </button>
          )}
        </div>
      </div>

      {}
      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
