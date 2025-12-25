'use client';

import OrderHistoryModal from '@/components/OrderHistoryModal';
import MenuItemDetailsModal from '@/components/MenuItemDetailsModal';
import { Loading } from '@/components/ui/loading';
import type { GetBranchMenuDetailsByIdResponse } from '@/services/restaurant-api.service';
import { getBranchMenuDetailsById, getRestaurantDetailsById } from '@/services/restaurant-api.service';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { CustomerCustomization } from '@/types/customization';
import type { GetRestaurantByNameResponse } from '../../page';
import { OrderType, ORDER_TYPE_CONFIG, isValidOrderType } from '@/types/orderTypes';
import { getFeatureFlags } from '@/utils/feature-flags';
import { Price } from '@/components/Price';
import { useTranslations } from 'next-intl';

export default function MenuPage() {
  const {
    id: restaurantId,
    branchId,
    menuId,
  } = useParams<{ id: string; branchId: string; menuId: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const flags = getFeatureFlags();
  const t = useTranslations('menu');
  const tCommon = useTranslations('common');
  const [menuDetails, setMenuDetails] = useState<GetBranchMenuDetailsByIdResponse | null>(null);
  const [restaurantDetails, setRestaurantDetails] = useState<GetRestaurantByNameResponse | null>(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  
  const [cartItems, setCartItems] = useState<Array<{
    cartItemId: string;
    menuItem: any;
    quantity: number;
    customization?: CustomerCustomization; 
  }>>([]);
  const groupRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const categoryButtonRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const headerRef = useRef<HTMLDivElement>(null);
  const [orderType, setOrderType] = useState<OrderType | null>(null);
  const [tableNumber, setTableNumber] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [error, setError] = useState<'not_found' | 'no_order_type' | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const COVER_HEIGHT = 192; 
  const MIN_HEADER_HEIGHT = 60;
  const COLLAPSE_DISTANCE = COVER_HEIGHT - MIN_HEADER_HEIGHT;
  const collapseProgress = Math.min(Math.max(scrollY / COLLAPSE_DISTANCE, 0), 1);

  useEffect(() => {
    if (!menuDetails) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          setScrollY(currentScrollY);

          const headerHeight = headerRef.current?.getBoundingClientRect().height || MIN_HEADER_HEIGHT;
          let currentCategory: number | null = null;

          for (const category of menuDetails.categories) {
            const element = groupRefs.current[category.id];
            if (element) {
              const rect = element.getBoundingClientRect();
              
              if (rect.top <= headerHeight + 50 && rect.bottom > headerHeight) {
                currentCategory = category.id;
                break;
              }
            }
          }

          if (currentCategory !== null && searchQuery === '') {
            setSelectedCategory(currentCategory);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuDetails, searchQuery, COLLAPSE_DISTANCE, MIN_HEADER_HEIGHT]);

  useEffect(() => {
    if (selectedCategory !== null && categoryButtonRefs.current[selectedCategory]) {
      const button = categoryButtonRefs.current[selectedCategory];
      button?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [selectedCategory]);

  const [isCustomizationOpen, setIsCustomizationOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<{
    id: number;
    name: string;
    description?: string;
    price: number | string;
    imageUrl?: string;
    isAvailable?: boolean;
  } | null>(null);
  const [itemCustomizations, setItemCustomizations] = useState<{
    itemId: number;
    groups: Array<{
      id: number;
      name: string;
      type: 'radio' | 'checkbox';
      options: Array<{ id: number; name: string; priceModifier: number; isDefault?: boolean }>;
      required: boolean;
      minSelections?: number;
      maxSelections?: number;
      description?: string;
    }>;
  } | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [menuData, restaurantData] = await Promise.all([
          getBranchMenuDetailsById(restaurantId, branchId, menuId),
          getRestaurantDetailsById(restaurantId, branchId)
        ]);
        setMenuDetails(menuData);
        setRestaurantDetails(restaurantData);
        setIsDataLoaded(true);
      } catch (error: any) {
        console.error('Error fetching data:', error);
        
        if (error?.response?.status === 404 || error?.status === 404) {
          setError('not_found');
        } else {
          
          setError('not_found');
        }
        setIsDataLoaded(true);
      }
    }

    fetchData();
  }, [restaurantId, branchId, menuId]);

  useEffect(() => {
    if (menuDetails && restaurantDetails) {
      document.title = `${menuDetails.name} - ${restaurantDetails.name} - TapGo`;
    }
  }, [menuDetails, restaurantDetails]);

  useEffect(() => {
    const savedCartItems = sessionStorage.getItem('cartItems');
    const savedBranchId = sessionStorage.getItem('currentBranchId');
    const savedMenuId = sessionStorage.getItem('currentMenuId');

    if (savedCartItems && savedBranchId === branchId && savedMenuId === menuId) {
      try {
        const items = JSON.parse(savedCartItems);
        
        setCartItems(items);
      } catch (error) {
        console.error('Error restoring cart:', error);
      }
    }
  }, [branchId, menuId]);

  useEffect(() => {
    if (!restaurantDetails) return;

    const orderTypeParam = searchParams.get('orderType');
    const tableParam = searchParams.get('t');

    if (orderTypeParam && isValidOrderType(orderTypeParam)) {

      setOrderType(orderTypeParam as OrderType);
      setError(null); 
      sessionStorage.setItem('orderType', orderTypeParam);
      sessionStorage.setItem('currentRestaurantId', restaurantId);
      sessionStorage.setItem('currentBranchId', branchId);
      sessionStorage.setItem('currentMenuId', menuId);

      if (orderTypeParam === OrderType.DINE_IN && tableParam) {
        setTableNumber(tableParam);
        sessionStorage.setItem('tableNumber', tableParam);
      } else {
        setTableNumber(null);
        sessionStorage.removeItem('tableNumber');
      }
    } else if (orderTypeParam) {
      
      console.warn(`Invalid order type: "${orderTypeParam}"`);
      sessionStorage.removeItem('orderType');
      sessionStorage.removeItem('tableNumber');
      setOrderType(null);
      setTableNumber(null);
      setError('no_order_type');

      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    } else {
      
      sessionStorage.removeItem('orderType');
      sessionStorage.removeItem('tableNumber');
      setOrderType(null);
      setTableNumber(null);
      setError('no_order_type');
    }
  }, [searchParams, restaurantDetails, branchId, menuId]);

  if (error === 'not_found') {
    return (
      <div className="min-h-screen bg-gray-50">
        {}
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <div className="relative h-48 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/70" />
            <div className="absolute left-0 right-0 bottom-0 px-4 sm:px-6 py-3">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gray-400/50 flex-shrink-0" />
                  <div className="ml-2.5">
                    <div className="h-6 w-32 bg-white/30 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {t('errorNotFoundTitle')}
            </h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              {t('errorNotFoundMessage')}
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              <span>{t('errorScanQrHint')}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error === 'no_order_type' && isDataLoaded && menuDetails && restaurantDetails) {
    return (
      <div className="min-h-screen bg-gray-50">
        {}
        <div className="sticky top-0 z-50 bg-white shadow-sm">
          <div className="relative h-48 overflow-hidden">
            <img
              src={
                restaurantDetails.branch?.menus?.find((m: any) => m.id === Number(menuId))?.bannerUrl ||
                restaurantDetails.bannerUrl ||
                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop'
              }
              alt={menuDetails.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/70" />
            <div className="absolute left-0 right-0 bottom-0 px-4 sm:px-6 py-3 border-b border-white/20">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between">
                  <div className="flex items-center flex-1 min-w-0">
                    {restaurantDetails.logoUrl && (
                      <img
                        src={restaurantDetails.logoUrl}
                        alt={restaurantDetails.name}
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0 border-2 border-white shadow-lg"
                      />
                    )}
                    <div className="ml-2.5 min-w-0 flex-1">
                      <h1 className="text-2xl font-bold truncate text-white" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>
                        {restaurantDetails.name}
                      </h1>
                      {flags.menu.showBranchAndMenuNames && (
                        <div className="flex items-center gap-1.5 text-xs text-white/90">
                          <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="truncate">{restaurantDetails.branch.name}</span>
                          <span>•</span>
                          <span className="truncate">{menuDetails.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={`flex items-center px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                    restaurantDetails.branch.isCurrentlyOpen
                      ? 'bg-green-500/90 text-white'
                      : 'bg-red-500/90 text-white'
                  }`}>
                    {restaurantDetails.branch.isCurrentlyOpen ? tCommon('open') : tCommon('closed')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 bg-amber-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {t('errorNoOrderTypeTitle')}
            </h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              {t('errorNoOrderTypeMessage')}
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-full text-sm text-amber-700">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              <span>{t('errorScanQrHint')}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!menuDetails || !restaurantDetails) {
    return <Loading message="Loading menu..." fullScreen />;
  }

  const filteredGroups = menuDetails.categories.map(category => ({
    ...category,
    items: category.items.filter(item =>
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  })).filter(category => category.items.length > 0);

  const addSimpleItem = (item: any) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(
        ci => ci.menuItem.id === item.id && !ci.customization
      );
      if (existingIndex >= 0) {
        
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1
        };
        return updated;
      }
      
      return [...prev, {
        cartItemId: `simple-${item.id}`,
        menuItem: item,
        quantity: 1,
        customization: undefined
      }];
    });
  };

  const decreaseSimpleItemQuantity = (itemId: number) => {
    setCartItems(prev => {
      const simpleIndex = prev.findIndex(
        ci => ci.menuItem.id === itemId && !ci.customization
      );
      if (simpleIndex >= 0) {
        const updated = [...prev];
        if (updated[simpleIndex].quantity <= 1) {
          
          updated.splice(simpleIndex, 1);
        } else {
          updated[simpleIndex] = {
            ...updated[simpleIndex],
            quantity: updated[simpleIndex].quantity - 1
          };
        }
        return updated;
      }
      return prev;
    });
  };

  const hasSimpleEntry = (itemId: number): boolean => {
    return cartItems.some(ci => ci.menuItem.id === itemId && !ci.customization);
  };

  const handlePlusButtonClick = (item: { id: number; name: string; description?: string; basePrice: number; images: string[]; optionGroups?: any[]; isAvailable?: boolean }) => {
    const itemHasCustomizations = item.optionGroups && item.optionGroups.length > 0;

    if (itemHasCustomizations) {
      
      openCustomizationModal(item);
    } else {
      
      addSimpleItem(item);
    }
  };

  const handleItemClick = (item: { id: number; name: string; description?: string; basePrice: number; images: string[]; optionGroups?: any[] }) => {
    openCustomizationModal(item);
  };

  const openCustomizationModal = (item: { id: number; name: string; description?: string; basePrice: number; images: string[]; optionGroups?: any[]; isAvailable?: boolean }) => {
    
    const customizations = {
      itemId: item.id,
      groups: item.optionGroups ? item.optionGroups.map((group: any) => ({
        id: group.id,
        name: group.name,
        type: group.type === 'single' ? 'radio' : 'checkbox' as 'radio' | 'checkbox',
        required: group.isRequired,
        minSelections: group.minSelections,
        maxSelections: group.maxSelections,
        options: group.options.map((opt: any) => ({
          id: opt.id,
          name: opt.name,
          priceModifier: opt.priceModifier,
          isDefault: opt.isDefault
        }))
      })) : []
    };

    setSelectedItem({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.basePrice,
      imageUrl: item.images?.[0],
      isAvailable: item.isAvailable,
    });
    setItemCustomizations(customizations);
    setIsCustomizationOpen(true);
  };

  const handleAddToCartWithCustomization = (customization: CustomerCustomization) => {
    if (!selectedItem) return;

    const menuItem = menuDetails?.categories
      .flatMap((category) => category.items)
      .find((item) => item.id === selectedItem.id);

    if (!menuItem) return;

    const cartItemId = `${selectedItem.id}-${Date.now()}`;

    setCartItems(prev => [
      ...prev,
      {
        cartItemId,
        menuItem,
        quantity: 1,
        customization
      }
    ]);
  };

  const getPrice = (price: number | string) => {
    const numPrice = typeof price === 'number' ? price : parseFloat(price) || 0;
    return <Price amount={numPrice} />;
  };

  const getItemTotalQuantity = (itemId: number): number => {
    return cartItems
      .filter(ci => ci.menuItem.id === itemId)
      .reduce((sum, ci) => sum + ci.quantity, 0);
  };

  const totalAmount = cartItems.reduce((sum, cartItem) => {
    const basePrice = cartItem.menuItem.basePrice;
    const customizationPrice = cartItem.customization?.totalPriceModifier || 0;
    const itemTotal = (basePrice + customizationPrice) * cartItem.quantity;
    return sum + itemTotal;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {}
      <div
        ref={headerRef}
        className="sticky top-0 z-50 bg-white"
        style={{
          boxShadow: collapseProgress > 0.3 ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none',
        }}
      >
        {}
        <div
          className="relative overflow-hidden transition-none"
          style={{
            height: `${COVER_HEIGHT - (collapseProgress * COLLAPSE_DISTANCE)}px`,
          }}
        >
          <img
            src={
              
              restaurantDetails.branch?.menus?.find(m => m.id === Number(menuId))?.bannerUrl ||
              restaurantDetails.bannerUrl ||
              'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop'
            }
            alt={menuDetails.name}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/70"
            style={{
              opacity: 1 - (collapseProgress * 0.3), 
            }}
          />
          {}
          <div
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${collapseProgress * 8}px)`,
              backgroundColor: `rgba(0, 0, 0, ${collapseProgress * 0.3})`,
            }}
          />

          {}
          <div
            className="absolute left-0 right-0 px-4 sm:px-6"
            style={{
              bottom: 0, 
              padding: `${12 - (collapseProgress * 4)}px 16px`,
              borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
              zIndex: 10,
            }}
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center flex-1 min-w-0">
                  {restaurantDetails.logoUrl && (
                    <img
                      src={restaurantDetails.logoUrl}
                      alt={restaurantDetails.name}
                      className="rounded-full object-cover flex-shrink-0 border-2 border-white shadow-lg"
                      style={{
                        width: `${48 - (collapseProgress * 12)}px`,
                        height: `${48 - (collapseProgress * 12)}px`,
                      }}
                    />
                  )}

                  <div className="ml-2.5 min-w-0 flex-1">
                    <h1
                      className="font-bold truncate text-white"
                      style={{
                        fontSize: `${1.5 - (collapseProgress * 0.5)}rem`,
                        textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
                      }}
                      {...(flags.menu.enableBranchRestaurantLinks && {
                        onClick: () => router.push(`/restaurants/${restaurantId}`),
                        className: "font-bold truncate text-white cursor-pointer hover:text-blue-200"
                      })}
                    >
                      {restaurantDetails.name}
                    </h1>

                    {}
                    {flags.menu.showBranchAndMenuNames && (
                      <div
                        style={{
                          opacity: Math.max(0, 1 - (collapseProgress * 2)),
                          maxHeight: collapseProgress > 0.5 ? 0 : '24px',
                          overflow: 'hidden',
                        }}
                      >
                        <div className="flex items-center gap-1.5 text-xs text-white/90">
                          <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="truncate">{restaurantDetails.branch.name}</span>
                          <span>•</span>
                          <span className="truncate">{menuDetails.name}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {}
                {tableNumber && orderType === OrderType.DINE_IN && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/20 text-white border border-white/30 flex-shrink-0 mr-2">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>{tCommon('table')} {tableNumber}</span>
                  </div>
                )}

                {}
                <div
                  className={`flex items-center px-2.5 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${restaurantDetails.branch.isCurrentlyOpen
                      ? 'bg-green-500/90 text-white'
                      : 'bg-red-500/90 text-white'
                    }`}
                  style={{
                    fontSize: `${0.75 - (collapseProgress * 0.1)}rem`,
                  }}
                >
                  {restaurantDetails.branch.isCurrentlyOpen ? tCommon('open') : tCommon('closed')}
                </div>

                {}
                {orderType && flags.menu.showOrderType && (
                  <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/20 text-white border border-white/30 flex-shrink-0 ml-2">
                    <span className="text-sm">{ORDER_TYPE_CONFIG[orderType].icon}</span>
                    <span>{ORDER_TYPE_CONFIG[orderType].label}</span>
                  </div>
                )}

                {}
                {flags.showOrderHistory && (
                  <button
                    onClick={() => setIsOrderHistoryOpen(true)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white/20 rounded-full transition-colors flex-shrink-0"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>

          </div>
          {}
        </div>
        {}

        {}
        <div
          className="border-b px-4 sm:px-6 py-2 bg-white"
          style={{
            borderBottomColor: 'rgba(229, 231, 235, 0.8)',
          }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center space-x-3 overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
              {}
              <div className="relative flex-shrink-0 w-48">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-4 w-4 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder={tCommon('searchItems')}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value !== '') {
                      setSelectedCategory(null);
                    }
                  }}
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
              </div>

              {}
              {searchQuery === '' && (
                <>
                  {menuDetails.categories.map((category) => (
                    <button
                      key={category.id}
                      ref={(el) => {
                        categoryButtonRefs.current[category.id] = el;
                      }}
                      onClick={() => {
                        const categoryElement = groupRefs.current[category.id];
                        if (categoryElement) {
                          const headerHeight = headerRef.current?.getBoundingClientRect().height || MIN_HEADER_HEIGHT;
                          const elementPosition = categoryElement.getBoundingClientRect().top;
                          const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 10;

                          window.scrollTo({
                            top: Math.max(0, offsetPosition),
                            behavior: 'smooth'
                          });
                        }
                        setSelectedCategory(category.id);
                      }}
                      className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all duration-200 flex-shrink-0 ${category.id === selectedCategory
                          ? 'bg-blue-100 text-blue-700 border-2 border-blue-200 shadow-sm'
                          : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </>
              )}
            </div>

            {}
            {searchQuery !== '' && (
              <div className="mt-2">
                <p className="text-sm text-gray-600">
                  {filteredGroups.reduce((total, group) => total + group.items.length, 0)} items found for "{searchQuery}"
                </p>
              </div>
            )}

            {}
            <style jsx>{`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
            `}</style>
          </div>
        </div>
        {}

        {}
        {!restaurantDetails.branch.isCurrentlyOpen && (
          <div className="px-4 sm:px-6 py-2 bg-red-50 border-b border-red-200">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center">
                <svg className="w-4 h-4 text-red-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm font-medium text-red-900">{t('branchClosed')}</p>
                <span className="mx-2 text-red-300">•</span>
                <p className="text-sm text-red-700">{t('branchClosedDesc')}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      {}

      {}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 pb-10">
        {filteredGroups.length === 0 && searchQuery !== '' && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1.5">No items found</h3>
            <p className="text-sm text-gray-500">No menu items match "{searchQuery}". Try a different search term.</p>
          </div>
        )}

        {filteredGroups.map((category) => (
          <div
            key={category.id}
            className="mb-5"
            ref={(el) => {
              groupRefs.current[category.id] = el;
            }}
          >
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {category.name}
              </h3>
            </div>

            <div className="space-y-0">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  className={`${!item.isAvailable ? 'opacity-60' : ''} cursor-pointer hover:bg-gray-50 transition-colors`}
                  onClick={() => handleItemClick(item)}
                >
                  <div className="flex gap-2.5 py-2.5 px-1">
                    {}
                    <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                      {item.images?.[0] ? (
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                          <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {}
                    <div className="flex-1 flex flex-col min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <h4 className="font-medium text-gray-900 text-base leading-tight line-clamp-1 flex-1">{item.name}</h4>
                        <div className="text-base font-bold text-gray-900 flex-shrink-0">
                          {getPrice(item.basePrice)}
                        </div>
                      </div>

                      {}
                      {(() => {
                        const tags = (item as any).tags || [];
                        const dietaryLabels = (item as any).dietaryLabels || [];
                        const spicyLevel = (item as any).spicyLevel;
                        const calories = (item as any).calories;
                        const hasAnyLabels = tags.length > 0 || dietaryLabels.length > 0 || (spicyLevel && spicyLevel > 0) || (calories && calories > 0);

                        if (hasAnyLabels || !item.isAvailable) {
                          return (
                            <div className="flex flex-wrap gap-1 mb-1">
                              {!item.isAvailable && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                                  <span className="text-[10px] font-bold">SOLD OUT</span>
                                </span>
                              )}

                              {}
                              {dietaryLabels.includes('bestseller') && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-700">
                                  <span className="text-[10px]">⭐ Bestseller</span>
                                </span>
                              )}
                              {dietaryLabels.includes('new') && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                                  <span className="text-[10px]">🆕 New</span>
                                </span>
                              )}

                              {}
                              {dietaryLabels.includes('gluten-free') && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-700">
                                  <span className="text-[10px]">🌾 Gluten-Free</span>
                                </span>
                              )}

                              {}
                              {(spicyLevel > 0 || dietaryLabels.includes('spicy')) && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                                  <span className="text-[10px]">🌶️ Spicy</span>
                                </span>
                              )}

                              {}
                              {(calories > 0) && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                                  <span className="text-[10px]">{calories} cal</span>
                                </span>
                              )}
                            </div>
                          );
                        }
                        return null;
                      })()}

                      {}
                      <div className="flex items-end justify-between gap-3 mt-auto">
                        {}
                        <div className="flex-1 min-w-0">
                          {item.description && (
                            <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                          )}

                          {}
                          {(() => {
                            const ingredients = (item as any).ingredients;
                            if (ingredients && typeof ingredients === 'string' && ingredients.trim()) {
                              return (
                                <div className="mt-1 flex items-start gap-1">
                                  <span className="text-xs text-gray-500 font-medium">Ingredients:</span>
                                  <span className="text-xs text-gray-500 line-clamp-1">{ingredients}</span>
                                </div>
                              );
                            }
                            return null;
                          })()}
                        </div>

                        {}
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          {getItemTotalQuantity(item.id) > 0 && (
                            <>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation(); 

                                  if (hasSimpleEntry(item.id)) {
                                    decreaseSimpleItemQuantity(item.id);
                                  } else {
                                    openCustomizationModal(item);
                                  }
                                }}
                                className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                              >
                                <span className="text-base text-gray-600 font-medium">−</span>
                              </button>

                              <div className="w-7 text-center">
                                <span className="font-bold text-gray-900 text-sm">
                                  {getItemTotalQuantity(item.id)}
                                </span>
                              </div>
                            </>
                          )}

                          <button
                            onClick={(e) => {
                              e.stopPropagation(); 
                              handlePlusButtonClick(item);
                            }}
                            disabled={!item.isAvailable || !restaurantDetails.branch.isCurrentlyOpen}
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shadow-sm ${item.isAvailable && restaurantDetails.branch.isCurrentlyOpen
                                ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                                : 'bg-gray-300 cursor-not-allowed'
                              }`}
                            title={!restaurantDetails.branch.isCurrentlyOpen ? 'Branch is currently closed' : !item.isAvailable ? 'Item unavailable' : 'Add to cart'}
                          >
                            <span className="text-base text-white font-medium">+</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {}
      {totalAmount > 0 && (
        <div className={`fixed left-1/2 -translate-x-1/2 z-50 ${flags.showMiniFooter ? 'bottom-[66px]' : 'bottom-[30px]'}`}>
          <button
            onClick={() => {
              
              sessionStorage.setItem('cartItems', JSON.stringify(cartItems));
              sessionStorage.setItem('currentRestaurantId', restaurantId);
              sessionStorage.setItem('currentBranchId', branchId);
              sessionStorage.setItem('currentMenuId', menuId);
              router.push(`/cart`);
            }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 text-base"
          >
            <div className="relative">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>
            <span className="font-semibold">{getPrice(totalAmount)}</span>
          </button>
        </div>
      )}

      <OrderHistoryModal isOpen={isOrderHistoryOpen} onClose={() => setIsOrderHistoryOpen(false)} />

      {}
      {selectedItem && itemCustomizations && (
        <MenuItemDetailsModal
          isOpen={isCustomizationOpen}
          onClose={() => {
            setIsCustomizationOpen(false);
            setSelectedItem(null);
            setItemCustomizations(null);
          }}
          item={selectedItem}
          customizations={itemCustomizations}
          onAddToCart={handleAddToCartWithCustomization}
          isBranchOpen={restaurantDetails.branch.isCurrentlyOpen}
          existingCartItems={cartItems.filter(ci => ci.menuItem.id === selectedItem.id)}
          onUpdateCartItemQuantity={(cartItemId, newQuantity) => {
            if (newQuantity <= 0) {
              setCartItems(prev => prev.filter(ci => ci.cartItemId !== cartItemId));
            } else {
              setCartItems(prev => prev.map(ci =>
                ci.cartItemId === cartItemId ? { ...ci, quantity: newQuantity } : ci
              ));
            }
          }}
        />
      )}
    </div>
  );
}