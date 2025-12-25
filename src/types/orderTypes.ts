
export enum OrderType {
  DELIVERY = 'delivery',
  PICKUP = 'pickup',
  DINE_IN = 'dine-in',
  DRIVE_THRU = 'drive-thru',
}

export interface OrderTypeConfig {
  value: OrderType;
  label: string;
  icon: string;
  color: string;
  bgColor: string;
  description: string;
  customerMessage: string;
}

export const ORDER_TYPE_CONFIG: Record<OrderType, OrderTypeConfig> = {
  [OrderType.DELIVERY]: {
    value: OrderType.DELIVERY,
    label: 'Delivery',
    icon: '🚚',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
    description: 'Get your order delivered to your location',
    customerMessage: 'Delivery to your location',
  },
  [OrderType.PICKUP]: {
    value: OrderType.PICKUP,
    label: 'Pickup',
    icon: '🏃',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    description: 'Pick up your order from the restaurant',
    customerMessage: 'Pickup from restaurant',
  },
  [OrderType.DINE_IN]: {
    value: OrderType.DINE_IN,
    label: 'Dine-In',
    icon: '🍽️',
    color: 'text-purple-700',
    bgColor: 'bg-purple-100',
    description: 'Dine in at the restaurant',
    customerMessage: 'Dine-in at restaurant',
  },
  [OrderType.DRIVE_THRU]: {
    value: OrderType.DRIVE_THRU,
    label: 'Drive-Thru',
    icon: '🚗',
    color: 'text-orange-700',
    bgColor: 'bg-orange-100',
    description: 'Drive-thru service',
    customerMessage: 'Drive-thru service',
  },
};

export function isValidOrderType(value: string | null): value is OrderType {
  if (!value) return false;
  return Object.values(OrderType).includes(value as OrderType);
}

export function isOrderTypeSupported(
  orderType: OrderType,
  branch: {
    acceptsDelivery?: boolean;
    acceptsPickup?: boolean;
    acceptsDineIn?: boolean;
    acceptsDriveThru?: boolean;
  }
): boolean {
  switch (orderType) {
    case OrderType.DELIVERY:
      return branch.acceptsDelivery === true;
    case OrderType.PICKUP:
      return branch.acceptsPickup === true;
    case OrderType.DINE_IN:
      return branch.acceptsDineIn === true;
    case OrderType.DRIVE_THRU:
      return branch.acceptsDriveThru === true;
    default:
      return false;
  }
}
