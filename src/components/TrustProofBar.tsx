import React from 'react';

const PLATFORM_NAMES = [
  'HubSpot',
  'Salesforce',
  'GoHighLevel',
  'Zoho CRM',
  'Pipedrive',
  'Odoo',
  'Google Sheets',
  'Google Ads',
  'Meta',
  'Microsoft Ads',
  'GA4',
];

export const TrustProofBar: React.FC = () => {
  return (
    <div className="overflow-hidden border-b border-slate-200/70 bg-white py-5">
      <div className="fade-edges-x mx-auto max-w-[1160px] overflow-hidden px-6 sm:px-10">
        <div className="animate-marquee-left flex items-center gap-12">
          {[...PLATFORM_NAMES, ...PLATFORM_NAMES].map((name, idx) => (
            <span
              key={`${name}-${idx}`}
              className="font-display shrink-0 text-sm font-semibold tracking-tight text-[#646881]/75 transition-colors hover:text-[#5347F2]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
