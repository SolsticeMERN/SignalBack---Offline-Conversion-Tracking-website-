import React, { useState, useEffect } from 'react';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import {
  HubSpotIcon,
  SalesforceIcon,
  ZohoIcon,
  GHLIcon,
  PipedriveIcon,
  GoogleSheetsIcon,
  GoogleAdsIcon,
  MetaIcon,
  GA4Icon,
  StapeIcon,
  GTMIcon,
  LinkedInIcon,
  ZapierIcon,
  MakeIcon,
  N8nIcon,
  SnapchatIcon,
  LookerIcon,
  ShopifyIcon,
  TikTokIcon,
  BigQueryIcon,
} from './BrandIcons';

interface HeroSectionProps {
  onOpenAudit: () => void;
}

const AD_PLATFORM_CYCLE = [
  { name: 'Snapchat Ads', dot: 'bg-indigo-600', icon: SnapchatIcon },
  { name: 'Google Ads', dot: 'bg-blue-600', icon: GoogleAdsIcon },
  { name: 'Meta Ads', dot: 'bg-indigo-600', icon: MetaIcon },
  { name: 'TikTok Ads', dot: 'bg-slate-900', icon: TikTokIcon },
  { name: 'LinkedIn Ads', dot: 'bg-sky-700', icon: LinkedInIcon },
];

const DATA_REPORTING_CYCLE = [
  { name: 'Looker Studio', dot: 'bg-blue-600', icon: LookerIcon },
  { name: 'GA4 Reports', dot: 'bg-amber-500', icon: GA4Icon },
  { name: 'BigQuery', dot: 'bg-indigo-600', icon: BigQueryIcon },
  { name: 'Stape sGTM', dot: 'bg-orange-500', icon: StapeIcon },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAudit }) => {
  const [adIdx, setAdIdx] = useState(0);
  const [dataIdx, setDataIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleHubMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relY * -6, y: relX * 6 });
  };

  const resetHubTilt = () => setTilt({ x: 0, y: 0 });

  useEffect(() => {
    const adTimer = setInterval(() => {
      setAdIdx((prev) => (prev + 1) % AD_PLATFORM_CYCLE.length);
    }, 2400);
    const dataTimer = setInterval(() => {
      setDataIdx((prev) => (prev + 1) % DATA_REPORTING_CYCLE.length);
    }, 2800);
    return () => {
      clearInterval(adTimer);
      clearInterval(dataTimer);
    };
  }, []);

  const currentAd = AD_PLATFORM_CYCLE[adIdx];
  const currentData = DATA_REPORTING_CYCLE[dataIdx];
  const CurrentAdIcon = currentAd.icon;
  const CurrentDataIcon = currentData.icon;

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#FFFFFF] py-16 sm:py-20 lg:py-28">
      {/* Soft Ambient Edge Glows (Matching Video Background Atmosphere) */}
      <div
        className="pointer-events-none absolute -top-24 -left-32 h-[420px] w-[420px] rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #E0E4FF 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -right-32 -bottom-24 h-[460px] w-[460px] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, #DDE2FF 0%, transparent 70%)' }}
      />

      {/* Animated Left Margin Ecosystem (Wide Monitors Only — Never Overlaps Content) */}
      <div className="pointer-events-none hidden 2xl:block">
        {/* Top-Left Floating Icons */}
        <div className="animate-float-slow absolute top-10 left-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/90 bg-white shadow-md">
          <GHLIcon className="h-7 w-7" />
        </div>
        <div
          className="animate-float-delayed absolute top-28 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-md"
          style={{ animationDelay: '0.6s' }}
        >
          <GoogleAdsIcon className="h-6 w-6" />
        </div>
        <div
          className="animate-float-slow absolute top-44 left-12 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-md"
          style={{ animationDelay: '1.1s' }}
        >
          <MetaIcon className="h-6 w-6" />
        </div>

        {/* Cycling ADS PLATFORMS Card */}
        <div className="absolute top-1/2 left-4 flex -translate-y-1/2 flex-col items-center gap-2">
          <span className="text-[9px] font-extrabold tracking-widest text-slate-400 uppercase">
            Ads Platforms
          </span>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-md transition-all duration-500">
            <CurrentAdIcon className="h-6 w-6" />
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm transition-all duration-500">
            <span className={`h-1.5 w-1.5 rounded-full ${currentAd.dot}`} />
            <span className="text-[11px] font-bold text-slate-800">{currentAd.name}</span>
          </div>
        </div>

        {/* Bottom-Left Animated Floating App Tile Cluster */}
        <div className="animate-float-cluster absolute bottom-8 left-4 h-36 w-36">
          <div className="absolute top-0 left-10 flex h-8 w-8 -rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <MetaIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute top-3 left-20 flex h-8 w-8 rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <TikTokIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute top-8 left-1 flex h-8 w-8 -rotate-12 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <GoogleAdsIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute top-12 left-12 flex h-8 w-8 rotate-3 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <LinkedInIcon className="h-4 w-4" />
          </div>
          <div className="absolute top-14 left-24 flex h-8 w-8 -rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <GHLIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute bottom-4 left-2 flex h-8 w-8 rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <HubSpotIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute bottom-2 left-13 flex h-8 w-8 -rotate-3 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <ShopifyIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute right-1 bottom-0 flex h-8 w-8 rotate-12 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <PipedriveIcon className="h-4.5 w-4.5" />
          </div>
        </div>
      </div>

      {/* Animated Right Margin Ecosystem (Wide Monitors Only — Never Overlaps Content) */}
      <div className="pointer-events-none hidden 2xl:block">
        {/* Top-Right Floating Icons */}
        <div className="animate-float-slow absolute top-10 right-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/90 bg-white shadow-md">
          <GA4Icon className="h-7 w-7" />
        </div>
        <div
          className="animate-float-delayed absolute top-28 right-5 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-md"
          style={{ animationDelay: '0.8s' }}
        >
          <GTMIcon className="h-6 w-6" />
        </div>
        <div
          className="animate-float-slow absolute top-44 right-11 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-md"
          style={{ animationDelay: '1.3s' }}
        >
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-emerald-500" />
          <StapeIcon className="h-6 w-6" />
        </div>

        {/* Cycling DATA & REPORTING Card */}
        <div className="absolute top-1/2 right-4 flex -translate-y-1/2 flex-col items-center gap-2">
          <span className="text-[9px] font-extrabold tracking-widest text-slate-400 uppercase">
            Data &amp; Reporting
          </span>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-md transition-all duration-500">
            <CurrentDataIcon className="h-6 w-6" />
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm transition-all duration-500">
            <span className={`h-1.5 w-1.5 rounded-full ${currentData.dot}`} />
            <span className="text-[11px] font-bold text-slate-800">{currentData.name}</span>
          </div>
        </div>

        {/* Bottom-Right Animated Floating App Tile Cluster */}
        <div
          className="animate-float-cluster absolute right-4 bottom-8 h-36 w-36"
          style={{ animationDelay: '1.5s' }}
        >
          <div className="absolute top-0 right-16 flex h-8 w-8 -rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <GA4Icon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute top-2 right-5 flex h-8 w-8 rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <BigQueryIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute top-10 right-12 flex h-8 w-8 -rotate-3 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <LookerIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute top-12 right-2 flex h-8 w-8 rotate-12 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <ZapierIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute bottom-6 right-20 flex h-8 w-8 rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <GoogleSheetsIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute right-10 bottom-4 flex h-8 w-8 -rotate-6 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <MakeIcon className="h-4.5 w-4.5" />
          </div>
          <div className="absolute right-1 bottom-1 flex h-8 w-8 rotate-3 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <N8nIcon className="h-4.5 w-4.5" />
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Eyebrow + Primary Headline + 1 Paragraph + Mailzy Pill CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-[#F3F3FE] px-4 py-1.5 text-xs font-bold tracking-wide text-[#5347F2] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#5347F2]" />
              Offline Conversion Tracking
            </div>

            <h1 className="font-display mt-6 text-4xl leading-[1.06] font-extrabold tracking-tight text-[#101122] sm:text-5xl lg:text-[3.35rem]">
              Send real sales back to{' '}
              <span className="text-[#5347F2]">Google Ads, Meta &amp; GA4.</span>
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#646881]">
              Stop optimising for form fills. I connect HubSpot, Salesforce, Zoho CRM, GoHighLevel,
              Pipedrive, Odoo, or a simple Google Sheet to Google Ads, Meta, Microsoft Ads, and GA4
              so your ads bid for paying customers, not just leads.
            </p>

            {/* Mailzy Pill CTAs with Circular Arrow */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenAudit}
                className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#5347F2] py-2 pr-2 pl-6 text-[15px] font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:bg-[#4438DF] active:scale-[0.98]"
              >
                <span>Get a free tracking audit</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5347F2]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
              <a
                href="#dashboard"
                className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white py-2 pr-2 pl-6 text-[15px] font-semibold text-[#101122] shadow-xs transition-colors hover:bg-slate-50"
              >
                <span>See live dashboard</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101122] text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Cleanly Spaced Interactive 3D Ecosystem (Faux-3D Tilt) */}
          <div className="lg:col-span-6">
            <div
              onMouseMove={handleHubMouseMove}
              onMouseLeave={resetHubTilt}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              className="relative mx-auto flex h-[540px] w-full max-w-[560px] items-center justify-center rounded-3xl border border-[#E5E7FB] bg-[#F4F5FE] p-4 transition-transform duration-300 ease-out"
            >
              {/* Orbit Ring, Orbiting Signal Dots & Dashed Connectors SVG */}
              <svg
                viewBox="0 0 560 540"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <circle
                  cx="280"
                  cy="270"
                  r="185"
                  stroke="#CBD5E1"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                {/* Orbiting Signal Dots */}
                <g className="animate-orbit-slow">
                  <circle cx="280" cy="85" r="5" fill="#F59E0B" />
                  <circle cx="280" cy="85" r="9" fill="#F59E0B" opacity="0.25" />
                </g>
                <g className="animate-orbit-reverse">
                  <circle cx="280" cy="455" r="4.5" fill="#2B35F5" />
                  <circle cx="280" cy="455" r="8.5" fill="#2B35F5" opacity="0.22" />
                </g>

                <path d="M110 145 L240 245" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
                <path d="M280 85 L280 220" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
                <path d="M445 145 L320 245" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
                <path d="M460 270 L345 270" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
                <path d="M440 390 L320 295" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
                <path d="M280 425 L280 315" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
                <path d="M115 390 L240 295" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
                <path d="M100 270 L215 270" stroke="#6366F1" strokeWidth="1.4" className="animate-dash-flow" />
              </svg>

              {/* Top-Left Technical Badge */}
              <div className="animate-float-slow absolute top-4 left-4 z-20 flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-white px-3 py-1.5 shadow-md">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
                <div className="leading-tight">
                  <div className="text-[10px] font-bold text-emerald-700">100% First-Party</div>
                  <div className="text-xs font-extrabold text-slate-900">SHA-256 &amp; Click ID</div>
                </div>
              </div>

              {/* Orbiting App Icons */}
              <div className="animate-float-delayed absolute top-5 right-6 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
                <GTMIcon className="h-5 w-5" />
              </div>
              <div className="animate-float-slow absolute top-36 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
                <ZapierIcon className="h-5 w-5" />
              </div>
              <div className="animate-float-delayed absolute bottom-20 left-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
                <LinkedInIcon className="h-4.5 w-4.5" />
              </div>
              <div className="animate-float-slow absolute right-5 bottom-20 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
                <MakeIcon className="h-5 w-5" />
              </div>

              {/* Top-Center: Salesforce */}
              <div className="animate-float-delayed absolute top-5 left-1/2 z-10 w-38 -translate-x-1/2 rotate-1 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <SalesforceIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Salesforce</div>
                    <div className="text-[10px] text-slate-500">Opportunity stages</div>
                  </div>
                </div>
              </div>

              {/* Upper-Left: HubSpot */}
              <div className="animate-float-slow absolute top-24 left-4 z-10 w-38 -rotate-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <HubSpotIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">HubSpot</div>
                    <div className="text-[10px] text-slate-500">Closed won deals</div>
                  </div>
                </div>
              </div>

              {/* Upper-Right: Zoho CRM */}
              <div className="animate-float-slow absolute top-20 right-12 z-10 w-38 rotate-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <ZohoIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Zoho CRM</div>
                    <div className="text-[10px] text-slate-500">GCLID + deal value</div>
                  </div>
                </div>
              </div>

              {/* Middle-Left: Pipedrive & Odoo */}
              <div className="animate-float-delayed absolute top-1/2 left-3 z-10 w-40 -translate-y-1/2 rotate-1 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <PipedriveIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Pipedrive &amp; Odoo</div>
                    <div className="text-[10px] text-slate-500">Webhooks + Make</div>
                  </div>
                </div>
              </div>

              {/* Middle-Right: Meta CAPI */}
              <div className="animate-float-delayed absolute top-1/2 right-3 z-10 w-38 -translate-y-1/2 -rotate-1 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <MetaIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Meta CAPI</div>
                    <div className="text-[10px] text-slate-500">CRM lead events</div>
                  </div>
                </div>
              </div>

              {/* Lower-Left: GA4 Import */}
              <div className="animate-float-slow absolute bottom-24 left-12 z-10 w-38 -rotate-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <GA4Icon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">GA4 Import</div>
                    <div className="text-[10px] text-slate-500">Measurement API</div>
                  </div>
                </div>
              </div>

              {/* Lower-Right: Google Sheets */}
              <div className="animate-float-slow absolute right-12 bottom-24 z-10 w-40 rotate-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <GoogleSheetsIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Google Sheets</div>
                    <div className="text-[10px] text-slate-500">No CRM? No problem</div>
                  </div>
                </div>
              </div>

              {/* Bottom-Center: GoHighLevel */}
              <div className="animate-float-delayed absolute bottom-12 left-1/2 z-10 w-38 -translate-x-1/2 -rotate-1 rounded-xl border border-slate-200 bg-white p-2.5 shadow-md">
                <div className="flex items-center gap-2">
                  <GHLIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">GoHighLevel</div>
                    <div className="text-[10px] text-slate-500">Pipeline stages</div>
                  </div>
                </div>
              </div>

              {/* Central Stacked 3D Browser Hub */}
              <div className="relative z-20 w-52 sm:w-56">
                <div className="absolute -top-3 -left-3 h-full w-full -rotate-6 rounded-2xl bg-[#4F46E5] shadow-lg" />
                <div className="absolute -top-1.5 -left-1.5 h-full w-full -rotate-3 rounded-2xl bg-[#6366F1] shadow-lg" />
                <div className="relative rounded-2xl border-2 border-[#4F46E5] bg-white p-4 shadow-2xl">
                  <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400" />
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    </div>
                    <span className="font-mono text-[10px] font-bold text-[#4F46E5]">
                      CLICK-ID + VALUE
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
                      <GoogleAdsIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-display text-sm leading-tight font-extrabold text-slate-950">
                        Offline Conversion
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                        CRM sales back to ads
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom-Left Badge */}
              <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-md">
                <GoogleAdsIcon className="h-4.5 w-4.5 shrink-0" />
                <div className="leading-tight">
                  <div className="text-[10px] font-semibold text-slate-500">Offline</div>
                  <div className="text-xs font-extrabold text-slate-900">Conversion Tracking</div>
                </div>
              </div>

              {/* Bottom-Right Badge */}
              <div className="absolute right-3 bottom-3 z-20 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-md">
                <StapeIcon className="h-4.5 w-4.5 shrink-0" />
                <div className="leading-tight">
                  <div className="text-[10px] font-semibold text-slate-500">Server-Side</div>
                  <div className="text-xs font-extrabold text-[#2B35F5]">sGTM &amp; Webhooks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
