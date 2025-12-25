import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export interface CardProps {
  logo_url?: string;
  banner_url: string;
  title: string;
  open_at?: number;
  close_at?: number;
  navigation_url: string;
}

function formatTime(minutes: number) {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(h)}:${pad(m)}`;
}

function isOpenNow(open_at: number, close_at: number): boolean {
  const now = new Date();
  
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  if (open_at < close_at) {
    return nowMinutes >= open_at && nowMinutes < close_at;
  } else {
    return nowMinutes >= open_at || nowMinutes < close_at;
  }
}

export const Card: React.FC<CardProps> = ({
  logo_url,
  banner_url,
  title,
  open_at,
  close_at,
  navigation_url,
}) => {
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();
  
  const openLabel = open_at !== undefined && close_at !== undefined
    ? `Daily: ${formatTime(open_at)} to ${formatTime(close_at)}`
    : undefined;
  const open = open_at !== undefined && close_at !== undefined
    ? isOpenNow(open_at, close_at)
    : undefined;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsNavigating(true);
    router.push(navigation_url);
  };

  return (
    <div 
      onClick={handleClick}
      className={`block h-full cursor-pointer ${isNavigating ? 'opacity-50 pointer-events-none' : ''}`}
    >
      <div className="bg-white rounded-xl shadow-md overflow-visible border border-gray-100 transition hover:shadow-lg h-full flex flex-col w-full max-w-xs">
        <div className="relative h-36 w-full">
          <img
            src={banner_url}
            alt="banner"
            className="object-cover w-full h-full rounded-t-xl"
          />
          {}
          {openLabel && (
            <div className="absolute top-3 right-3 bg-[#6C3EB8] text-white text-xs font-semibold px-3 py-1 rounded-full shadow z-20">
              {openLabel}
            </div>
          )}
          {}
          {logo_url && (
            <div className="absolute -bottom-6 left-3 bg-white rounded-2xl shadow-lg p-2 flex items-center justify-center z-30 w-12 h-12 border border-gray-100">
              <img
                src={logo_url}
                alt={`${title} logo`}
                className="w-9 h-9 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}
        </div>
        <div className="pt-8 pb-3 px-3 flex-1 flex flex-col justify-between relative">
          <div>
            <div className="text-base font-semibold text-gray-900 mb-1">{title}</div>
            {openLabel && <div className="text-xs text-gray-500">{openLabel}</div>}
          </div>
          {}
          {open !== undefined && (
            <div className="absolute bottom-3 right-3">
              {open ? (
                <span className="bg-green-100 text-green-700 text-xs font-medium px-2.5 py-0.5 rounded-full">Open</span>
              ) : (
                <span className="bg-red-100 text-red-600 text-xs font-medium px-2.5 py-0.5 rounded-full">Closed</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
