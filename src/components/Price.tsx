

import React from 'react';
import { DIRHAM_SYMBOL } from '@/utils/price';

interface PriceProps {
  amount: number;
  decimals?: number;
  className?: string;
  showSymbol?: boolean;
}

export function Price({ amount, decimals = 2, className = '', showSymbol = true }: PriceProps) {
  const formattedAmount = amount.toFixed(decimals);

  return (
    <span className={className}>
      {showSymbol && (
        <>
          <span className="dirham-symbol">{DIRHAM_SYMBOL}</span>
          {' '}
        </>
      )}
      {formattedAmount}
    </span>
  );
}

export function priceText(amount: number, decimals: number = 2): React.ReactElement {
  return <Price amount={amount} decimals={decimals} />;
}

interface PriceRangeProps {
  minAmount: number;
  maxAmount: number;
  decimals?: number;
  className?: string;
}

export function PriceRange({ minAmount, maxAmount, decimals = 2, className = '' }: PriceRangeProps) {
  const formattedMin = minAmount.toFixed(decimals);
  const formattedMax = maxAmount.toFixed(decimals);

  return (
    <span className={className}>
      <span className="dirham-symbol">{DIRHAM_SYMBOL}</span> {formattedMin} - {formattedMax}
    </span>
  );
}
