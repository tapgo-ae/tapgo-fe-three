'use client';

interface StatusHeaderProps {
  status: string;
  tableNumber?: string;
  paymentStatus?: string;
  paymentMethod?: string;
}

const statusConfig = {
  pending: {
    label: 'Order Placed',
    color: 'text-blue-600',
    progressColor: 'bg-blue-600',
    filledBars: 1,
  },
  
  awaiting_payment: {
    label: 'Awaiting Payment',
    color: 'text-amber-600',
    progressColor: 'bg-amber-500',
    filledBars: 0,
  },
  confirmed: {
    label: 'Order Confirmed',
    color: 'text-blue-600',
    progressColor: 'bg-blue-600',
    filledBars: 1,
  },
  preparing: {
    label: 'Preparing',
    color: 'text-blue-600',
    progressColor: 'bg-blue-600',
    filledBars: 2,
  },
  ready: {
    label: 'Ready',
    color: 'text-blue-600',
    progressColor: 'bg-blue-600',
    filledBars: 3,
  },
  completed: {
    label: 'Completed',
    color: 'text-green-600',
    progressColor: 'bg-green-600',
    filledBars: 4,
  },
  delivered: {
    label: 'Delivered',
    color: 'text-green-600',
    progressColor: 'bg-green-600',
    filledBars: 4,
  },
  cancelled: {
    label: 'Cancelled',
    color: 'text-red-600',
    progressColor: 'bg-red-600',
    filledBars: 0,
  },
};

export function StatusHeader({ status, tableNumber, paymentStatus, paymentMethod }: StatusHeaderProps) {
  
  const isAwaitingPayment = paymentMethod !== 'cash' &&
    (paymentStatus === 'pending' || paymentStatus === 'failed');

  const effectiveStatus = isAwaitingPayment ? 'awaiting_payment' : status;
  const config = statusConfig[effectiveStatus as keyof typeof statusConfig] || statusConfig.pending;

  return (
    <div className="bg-white">
      <div className="px-4 py-3">
        {}
        <div className="flex items-center justify-between mb-3">
          {}
          <h1 className={`text-xl font-semibold ${config.color}`}>
            {config.label}
          </h1>

          {}
          {tableNumber && (
            <div className="text-sm text-gray-600">
              <span className="font-medium">Table: </span>
              <span className="font-semibold text-gray-900">{tableNumber}</span>
            </div>
          )}
        </div>

        {}
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((barIndex) => (
            <div
              key={barIndex}
              className={`flex-1 h-1 rounded-full transition-all duration-500 ${
                barIndex <= config.filledBars
                  ? config.progressColor
                  : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
