

export const DIRHAM_SYMBOL = 'ê';

export function getCurrencySymbol(): string {
  return DIRHAM_SYMBOL;
}

export function formatPrice(amount: number, decimals: number = 2): string {
  const formattedAmount = amount.toFixed(decimals);
  
  return `${DIRHAM_SYMBOL} ${formattedAmount}`;
}

export function formatAmount(amount: number, decimals: number = 2): string {
  return amount.toFixed(decimals);
}

export function formatPriceRange(minAmount: number, maxAmount: number, decimals: number = 2): string {
  const formattedMin = minAmount.toFixed(decimals);
  const formattedMax = maxAmount.toFixed(decimals);
  return `${DIRHAM_SYMBOL} ${formattedMin} - ${formattedMax}`;
}

export function parsePrice(priceString: string): number {
  
  const cleaned = priceString.replace(/[^\d.]/g, '');
  return parseFloat(cleaned) || 0;
}
