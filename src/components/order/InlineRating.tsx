'use client';

import { useState, useEffect } from 'react';

interface InlineRatingProps {
  onSubmit: (rating: number) => Promise<void>;
  isSubmitting?: boolean;
  initialRating?: number;
}

export function InlineRating({ onSubmit, isSubmitting = false, initialRating = 0 }: InlineRatingProps) {
  const [rating, setRating] = useState<number>(initialRating);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setRating(initialRating);
  }, [initialRating]);

  const handleSubmit = async (selectedRating: number) => {
    if (selectedRating === 0) return;

    try {
      await onSubmit(selectedRating);
      setRating(selectedRating);
      setShowSuccess(true);
      
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (error) {
      console.error('Error submitting rating:', error);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-center text-lg text-gray-700 font-medium">
        {rating > 0 ? 'Update your rating' : 'How\'s your overall experience?'}
      </h3>

      {}
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => {
              
              handleSubmit(star);
            }}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            disabled={isSubmitting}
            className="transition-transform hover:scale-110 focus:outline-none disabled:opacity-50"
          >
            <svg
              className={`w-10 h-10 sm:w-12 sm:h-12 ${
                star <= (hoverRating || rating)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          </button>
        ))}
      </div>

      {}
      {showSuccess && (
        <div className="text-center">
          <p className="text-green-600 font-medium animate-pulse">✅ Rating updated!</p>
        </div>
      )}

      {}
      {!showSuccess && (hoverRating > 0 || rating > 0) && (
        <div className="text-center">
          <p className="text-lg font-semibold text-gray-900">
            {(hoverRating || rating) === 1 && '😞 Poor'}
            {(hoverRating || rating) === 2 && '😐 Fair'}
            {(hoverRating || rating) === 3 && '🙂 Good'}
            {(hoverRating || rating) === 4 && '😊 Very Good'}
            {(hoverRating || rating) === 5 && '🤩 Excellent'}
          </p>
        </div>
      )}
    </div>
  );
}
