import React from 'react';

export const HubSpotIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="12" cy="12" r="11" fill="#FFF3EE" />
    <path
      d="M15.8 9.2V6.8a1.4 1.4 0 1 0-1.4 0v2.4a3.6 3.6 0 0 0-1.9.7L8.7 7.1a1.6 1.6 0 1 0-.9 1.1l3.7 2.7a3.6 3.6 0 0 0 .2 3.3l-1.3 1.3a1.3 1.3 0 1 0 .9.9l1.3-1.3a3.6 3.6 0 1 0 3.2-5.9Zm-.7 5.2a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Z"
      fill="#FF7A59"
    />
  </svg>
);

export const SalesforceIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M9.8 6.5a4.2 4.2 0 0 1 7.6 1.3 3.4 3.4 0 0 1 4.1 3.3 3.5 3.5 0 0 1-3.5 3.5H7a3.5 3.5 0 0 1-.4-7 4.2 4.2 0 0 1 3.2-1.1Z"
      fill="#00A1E0"
    />
  </svg>
);

export const GoogleSheetsIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect x="4" y="2.5" width="16" height="19" rx="2.5" fill="#0F9D58" />
    <path d="M14.5 2.5L20 8h-4.5a1 1 0 0 1-1-1V2.5Z" fill="#87CEAC" />
    <rect x="7" y="10.5" width="10" height="7" rx="0.8" fill="white" />
    <path d="M7 13.8h10M12 10.5v7" stroke="#0F9D58" strokeWidth="1.2" />
  </svg>
);

export const GoogleAdsIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M3.5 17.5L9.8 5.8a2.2 2.2 0 0 1 3.9 2.1L7.4 19.6a2.2 2.2 0 0 1-3.9-2.1Z" fill="#FBBC04" />
    <path d="M14.2 5.8l6.3 11.7a2.2 2.2 0 0 1-3.9 2.1L10.3 7.9a2.2 2.2 0 0 1 3.9-2.1Z" fill="#4285F4" />
    <circle cx="5.5" cy="18.5" r="2.3" fill="#34A853" />
  </svg>
);

export const MetaIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M6.8 8.2c-2.3 0-4 2-4 4.5 0 2.3 1.4 3.8 3.2 3.8 1.6 0 2.7-1.1 4.1-3.4l1.2-2 1.2 2c1.4 2.3 2.5 3.4 4.1 3.4 1.8 0 3.2-1.5 3.2-3.8 0-2.5-1.7-4.5-4-4.5-1.6 0-2.8 1-4.5 3.6-1.7-2.6-2.9-3.6-4.5-3.6Z"
      stroke="#0668E1"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GA4Icon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect x="15.5" y="3.5" width="4" height="17" rx="2" fill="#F9AB00" />
    <rect x="9.8" y="9.5" width="4" height="11" rx="2" fill="#E37400" />
    <circle cx="6.2" cy="18.2" r="2.3" fill="#E37400" />
  </svg>
);

export const GTMIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M12 3l8 8-8 8-8-8 8-8Z" fill="#4285F4" />
    <path d="M12 3l8 8-4 4-8-8 4-4Z" fill="#8AB4F8" />
    <circle cx="12" cy="15" r="2" fill="#246FDB" />
  </svg>
);

export const ZapierIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="5" fill="#FF4A00" />
    <path d="M12 5v14M5 12h14M7.2 7.2l9.6 9.6M16.8 7.2l-9.6 9.6" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

export const MakeIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="5" fill="#6D00CC" />
    <rect x="5" y="7" width="3" height="10" rx="1" fill="white" transform="rotate(-12 5 7)" />
    <rect x="10.5" y="6.5" width="3" height="10.5" rx="1" fill="white" />
    <rect x="16" y="7" width="3" height="10" rx="1" fill="white" transform="rotate(10 16 7)" />
  </svg>
);

export const N8nIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="5" fill="#FFF0F3" />
    <circle cx="6.5" cy="12" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
    <circle cx="12.5" cy="8.5" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
    <circle cx="17.5" cy="14.5" r="2.2" stroke="#EA4B71" strokeWidth="1.8" />
    <path d="M8.5 11l2-1.5M14.3 10l1.8 2.8" stroke="#EA4B71" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const StapeIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#F8FAFC" />
    <path d="M5 6h8l-4 6 4 6H5l4-6-4-6Z" fill="#FF6B2B" />
    <path
      d="M17.5 10.2c-.5-.6-1.3-.9-2.1-.9-1.2 0-2 .6-2 1.5 0 1 .9 1.3 2.2 1.6 1.5.3 2.5.9 2.5 2.2 0 1.4-1.2 2.4-2.9 2.4-1.3 0-2.4-.5-3.1-1.3l1.1-1.1c.5.6 1.2.9 2 .9 1 0 1.6-.4 1.6-1 0-.7-.6-1-1.9-1.3-1.6-.4-2.7-.9-2.7-2.4 0-1.4 1.2-2.4 3-2.4 1.1 0 2.1.4 2.8 1.1l-.5.7Z"
      fill="#0F172A"
    />
  </svg>
);

export const ZohoIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect x="2" y="7.5" width="4.5" height="9" rx="1" fill="#E42527" />
    <rect x="7" y="7.5" width="4.5" height="9" rx="1" fill="#089949" />
    <rect x="12" y="7.5" width="4.5" height="9" rx="1" fill="#226DB4" />
    <rect x="17" y="7.5" width="4.5" height="9" rx="1" fill="#F9B21D" />
  </svg>
);

export const GHLIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="6" fill="#EFF6FF" />
    <path d="M7 16V10l2-2 2 2v6H7Z" fill="#2563EB" />
    <path d="M12.5 16V7.5l2-2 2 2V16h-4Z" fill="#10B981" />
  </svg>
);

export const PipedriveIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="12" cy="12" r="10" fill="#1B2B34" />
    <path d="M10 17V9.5c0-1.4 1-2.5 2.5-2.5S15 8.1 15 9.5 14 12 12.5 12H10" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path d="M7.5 10v6.5M7.5 7.5v.1M11 16.5V10m0 2c0-1.2 1-2 2.2-2s2.3.8 2.3 2.3v4.2" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SnapchatIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="5" fill="#FFFC00" />
    <path
      d="M12 5.5c-2 0-3.3 1.3-3.3 3.3v1.3c-.4 0-.8-.2-1-.2-.4 0-.6.3-.6.6 0 .4.5.7 1 .9-.2.9-1 2.2-2.4 2.7-.3.1-.5.4-.4.7.1.3.6.6 1.5.7.2.5.4.9.8.9.4 0 .8-.2 1.4-.2.6 0 1.4.8 3 .8s2.4-.8 3-.8c.6 0 1 .2 1.4.2.4 0 .6-.4.8-.9.9-.1 1.4-.4 1.5-.7.1-.3-.1-.6-.4-.7-1.4-.5-2.2-1.8-2.4-2.7.5-.2 1-.5 1-.9 0-.3-.2-.6-.6-.6-.2 0-.6.2-1 .2V8.8c0-2-1.3-3.3-3.3-3.3Z"
      fill="white"
      stroke="#0F172A"
      strokeWidth="1.2"
    />
  </svg>
);

export const LookerIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="13" cy="12" r="4.5" stroke="#4285F4" strokeWidth="2.2" />
    <circle cx="8" cy="7.5" r="2.2" stroke="#EA4335" strokeWidth="1.8" />
    <circle cx="6.5" cy="14" r="1.8" stroke="#FBBC04" strokeWidth="1.8" />
    <path d="M16.2 15.2l3.3 3.3" stroke="#34A853" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const ShopifyIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M16.5 6.5l2.5.7 1.3 12.8-12 2.2L4.5 7.7l2-.6" fill="#95BF47" />
    <path d="M9.5 7V5.5a2.5 2.5 0 0 1 5 0V7" stroke="#5E8E3E" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12.5 11.2c-.5-.3-1.2-.4-1.7-.1-.5.3-.5 1 .1 1.4.8.4 1.7.8 1.7 1.9 0 1.2-1 1.9-2.2 1.9-.7 0-1.4-.2-1.9-.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="5" fill="#0F172A" />
    <path
      d="M13.5 6.5v7.8a2.7 2.7 0 1 1-2-2.6v1.9a1 1 0 1 0 .6.9V6.5h1.4c.3 1.7 1.6 3 3.3 3.2v1.6a4.8 4.8 0 0 1-3.3-1.2"
      fill="white"
    />
  </svg>
);

export const BigQueryIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="11" cy="11" r="6.5" stroke="#4285F4" strokeWidth="2.2" />
    <path d="M8.5 12v-2M11 12V8.5M13.5 12v-1" stroke="#4285F4" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M16 16l4 4" stroke="#1A73E8" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const SignalBackLogo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg viewBox="0 0 36 36" className={className} fill="none" aria-label="SignalBack Logo">
    <defs>
      <linearGradient id="sb-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6B5FF8" />
        <stop offset="100%" stopColor="#4A3CE8" />
      </linearGradient>
    </defs>
    <rect width="36" height="36" rx="10" fill="url(#sb-grad)" />
    {/* Return signal arc + upward conversion arrow */}
    <path
      d="M10.5 23.5C10.5 19.5 13.5 17 17.5 17H21.5"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M17.5 12.5L23.5 12.5L23.5 18.5"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.5 21.5L23.5 12.5"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="10.5" cy="24" r="2.2" fill="#A5F3FC" />
  </svg>
);

