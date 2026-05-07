'use client';

import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { ChevronLeft } from 'lucide-react';

interface TopBarProps {
  title: string;
  back?: string;
  trailing?: React.ReactNode;
  showAvatar?: boolean;
}

export function StatusBar() {
  return (
    <div className="h-11 px-6 flex items-center justify-between text-[13px] font-semibold text-white relative z-30">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill="none">
          <rect x="0" y="7" width="3" height="4" rx="0.5" fill="white" />
          <rect x="4.5" y="5" width="3" height="6" rx="0.5" fill="white" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.5" fill="white" />
          <rect x="13.5" y="0" width="3" height="11" rx="0.5" fill="white" />
        </svg>
        {/* Wifi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path
            d="M8 11.5l-1.5-1.6c-1 .1-1.7.4-2.4 1.1L8 11.5z"
            fill="white"
          />
          <path
            d="M8 8.7c-1.5 0-2.9.5-4 1.4l-1.5-1.6C4 7.3 5.9 6.5 8 6.5s4 .8 5.5 2l-1.5 1.6c-1.1-.9-2.5-1.4-4-1.4z"
            fill="white"
          />
          <path
            d="M8 4.6c-2.6 0-4.9.9-6.7 2.4L0 5.4C2.2 3.5 5 2.5 8 2.5s5.8 1 8 2.9L14.7 7C12.9 5.5 10.6 4.6 8 4.6z"
            fill="white"
          />
        </svg>
        {/* Battery */}
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3" stroke="white" opacity="0.5" />
          <rect x="2" y="2" width="18" height="9" rx="1.5" fill="white" />
          <rect x="24" y="4" width="2" height="5" rx="1" fill="white" opacity="0.5" />
        </svg>
      </div>
    </div>
  );
}

export function TopBar({ title, back, trailing, showAvatar }: TopBarProps) {
  return (
    <div className="px-5 pt-2 pb-4 flex items-center justify-between">
      <div className="flex items-center gap-3 min-w-0">
        {back ? (
          <Link
            href={back}
            className="h-9 w-9 -ml-2 rounded-full bg-white/5 backdrop-blur flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <ChevronLeft size={20} className="text-ink" />
          </Link>
        ) : (
          showAvatar && <Avatar initials="MS" tint="#CA9345" size={36} />
        )}
        <h1 className="font-display text-[26px] leading-none font-semibold tracking-tight truncate">
          {title}
        </h1>
      </div>
      {trailing}
    </div>
  );
}
