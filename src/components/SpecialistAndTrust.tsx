import React, { useState, useEffect } from 'react';
import { Reveal } from './Reveal';
import {
  FileText,
  Users,
  Layers,
  Target,
  Link2,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Play,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import {
  GA4Icon,
  GTMIcon,
  StapeIcon,
  ZapierIcon,
  MakeIcon,
  N8nIcon,
  HubSpotIcon,
  SalesforceIcon,
} from './BrandIcons';

interface SpecialistProps {
  onOpenAudit: () => void;
}

const CITIES = [
  { city: 'New York', flag: '🇺🇸', tz: 'America/New_York', zoneLabel: 'EST / EDT' },
  { city: 'Los Angeles', flag: '🇺🇸', tz: 'America/Los_Angeles', zoneLabel: 'PST / PDT' },
  { city: 'London', flag: '🇬🇧', tz: 'Europe/London', zoneLabel: 'GMT / BST' },
  { city: 'Toronto', flag: '🇨🇦', tz: 'America/Toronto', zoneLabel: 'EST / EDT' },
  { city: 'Sydney', flag: '🇦🇺', tz: 'Australia/Sydney', zoneLabel: 'AEST / AEDT' },
];

const formatCityTime = (date: Date, timeZone: string) =>
  new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone,
  }).format(date);

export const SpecialistAndTrust: React.FC<SpecialistProps> = ({ onOpenAudit }) => {
  const [selectedCity, setSelectedCity] = useState('New York');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Quick Summary Card (Mailzy Clean White + Iris Wells) */}
        <Reveal>
        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_20px_60px_rgba(16,17,34,0.05)] sm:p-10">
          <span className="inline-block rounded-full bg-[#F3F3FE] px-3.5 py-1 text-xs font-bold tracking-wide text-[#5347F2] uppercase">
            Quick Summary
          </span>
          <h2 className="font-display mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-4xl">
            Offline conversion tracking at a glance.
          </h2>
          <p className="mt-2 text-sm font-medium text-[#646881]">
            Conversion tracking specialist · End-to-end CRM &amp; Sheet implementation
          </p>

          <div className="mt-6 rounded-2xl border border-indigo-100 border-l-4 border-l-[#5347F2] bg-[#F7F7FC] p-5 text-[15px] leading-relaxed text-[#646881]">
            <strong className="text-[#101122]">Offline conversion tracking (OCT)</strong> sends the
            results that happen after a lead form, such as a{' '}
            <strong className="text-[#101122]">qualified lead, booked call or closed deal</strong>,
            from your <strong className="text-[#101122]">CRM or Google Sheet</strong> back to{' '}
            <strong className="text-[#101122]">Google Ads, Meta and other ad platforms</strong>.
            Each result is matched to the original ad click with its{' '}
            <strong className="text-[#101122]">click ID or hashed customer data</strong>, so the
            platforms learn which campaigns bring real customers and can bid for more of them.
          </div>

          {/* 8 Clean Icon Cards */}
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FileText,
                title: 'What it is',
                desc: 'Sending sales that happen after the click (calls, meetings, signed deals) from your CRM back to your ad platforms.',
              },
              {
                icon: Users,
                title: 'Who it is for',
                desc: 'Lead generation, B2B, high-ticket services, clinics, real estate, education and any business closing offline.',
              },
              {
                icon: Layers,
                title: 'Data sources',
                desc: 'HubSpot, Salesforce, Zoho CRM, GoHighLevel, Pipedrive, Odoo, custom CRMs, or a simple Google Sheet.',
              },
              {
                icon: Target,
                title: 'Ad platforms',
                desc: 'Google Ads, Meta (Conversions API), Microsoft Ads, LinkedIn, TikTok, Snapchat, Pinterest and GA4.',
              },
              {
                icon: Link2,
                title: 'How it matches',
                desc: 'Click IDs (GCLID, FBCLID, MSCLKID) saved on each lead, plus SHA-256 hashed email and phone.',
              },
              {
                icon: Zap,
                title: 'Automation',
                desc: 'Native integrations, webhooks, Zapier, Make, n8n, Stape or Apps Script with zero manual work.',
              },
              {
                icon: ShieldCheck,
                title: 'Ownership',
                desc: 'Built in your own CRM and ad accounts, documented, with a walkthrough of the new data.',
              },
              {
                icon: CheckCircle2,
                title: 'First step',
                desc: 'A free audit of your CRM, click ID capture and current conversions, with the gaps I would fix first.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/75 bg-[#FAFAFC] p-5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F3FE] text-[#5347F2]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-display mt-3.5 text-base font-bold text-[#101122]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#646881]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
        </Reveal>

        {/* How Does OCT Work + Specialist Video/Portrait Card */}
        <Reveal delay={100}>
        <div className="mt-20 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div
              onClick={onOpenAudit}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-slate-200/80 bg-[#0F1126] shadow-xl"
            >
              <img
                src="./images/specialist-couch.jpg"
                alt="Offline Conversion Tracking Walkthrough"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0F1126]/25">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#5347F2] shadow-xl transition-transform group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </div>
              </div>
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl bg-[#0F1126]/85 px-4 py-3 text-white backdrop-blur-xs">
                <span className="font-display text-sm font-bold">
                  Offline Conversion Tracking Walkthrough
                </span>
                <span className="text-xs font-semibold text-indigo-200">Book live audit →</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-4xl">
              How does offline conversion tracking work?
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#646881] sm:text-base">
              When someone clicks your ad, I capture the{' '}
              <strong className="text-[#101122]">click ID (GCLID, FBCLID or MSCLKID)</strong> and
              UTM values with <strong className="text-[#101122]">Google Tag Manager</strong> and
              save them on the lead in your{' '}
              <strong className="text-[#101122]">CRM or Google Sheet</strong>, together with the
              email and phone.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#646881] sm:text-base">
              When that lead later becomes <strong className="text-[#101122]">qualified</strong>,
              books a call or <strong className="text-[#101122]">closes as a sale</strong>, an
              automation sends the result back to{' '}
              <strong className="text-[#101122]">
                Google Ads, Meta, Microsoft Ads, LinkedIn and GA4
              </strong>{' '}
              with the deal value.
            </p>
            <button
              onClick={onOpenAudit}
              className="mt-6 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#5347F2] py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4438DF]"
            >
              <span>Get a free tracking audit</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#5347F2]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Global Timezone Availability Bar (Mailzy Iris-Violet Gradient Card) */}
        <div
          className="mt-20 rounded-3xl p-7 text-white shadow-xl sm:p-9"
          style={{ background: 'linear-gradient(155deg, #6A5FF8 0%, #4E41E8 100%)' }}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-bold text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
                  Available 7 days a week
                </span>
                <span className="text-xs font-medium text-indigo-100">
                  Local-time strategy &amp; onboarding calls
                </span>
              </div>
              <h3 className="font-display mt-3 text-xl font-extrabold text-white sm:text-2xl">
                Offline conversion tracking for the USA, UK, Canada &amp; Australia
              </h3>
            </div>

            <button
              onClick={onOpenAudit}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 self-start rounded-full bg-white py-2 pr-2 pl-5 text-sm font-bold text-[#101122] shadow-sm transition-colors hover:bg-indigo-50 md:self-center"
            >
              <Clock className="h-4 w-4 text-[#5347F2]" />
              <span>Book call ({selectedCity} time)</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5347F2] text-white">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CITIES.map((c) => {
              const isSelected = selectedCity === c.city;
              const liveTime = formatCityTime(now, c.tz);
              return (
                <button
                  key={c.city}
                  onClick={() => setSelectedCity(c.city)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition-all ${
                    isSelected
                      ? 'bg-white text-[#101122] shadow-md'
                      : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl leading-none">{c.flag}</span>
                    <div>
                      <div className="font-display text-sm font-extrabold">{c.city}</div>
                      <div
                        className={`text-xs font-semibold ${
                          isSelected ? 'text-[#5347F2]' : 'text-indigo-100'
                        }`}
                      >
                        {liveTime}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`hidden text-[10px] font-bold xl:inline ${
                      isSelected ? 'text-slate-400' : 'text-indigo-100/75'
                    }`}
                  >
                    {c.zoneLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CRMs, Ad Platforms and Tools Horizontal Marquee */}
        <div className="mt-14 text-center">
          <h3 className="font-display text-xl font-extrabold text-[#101122]">
            CRMs, Ad Platforms and Tools I Connect
          </h3>
          <div className="fade-edges-x mt-6 overflow-hidden">
            <div className="animate-marquee-left flex items-center gap-4">
              {[
                ...[
                  { name: 'Google Analytics 4', icon: GA4Icon },
                  { name: 'Google Tag Manager', icon: GTMIcon },
                  { name: 'Stape', icon: StapeIcon },
                  { name: 'Zapier', icon: ZapierIcon },
                  { name: 'Make', icon: MakeIcon },
                  { name: 'n8n', icon: N8nIcon },
                  { name: 'HubSpot', icon: HubSpotIcon },
                  { name: 'Salesforce', icon: SalesforceIcon },
                ],
                ...[
                  { name: 'Google Analytics 4', icon: GA4Icon },
                  { name: 'Google Tag Manager', icon: GTMIcon },
                  { name: 'Stape', icon: StapeIcon },
                  { name: 'Zapier', icon: ZapierIcon },
                  { name: 'Make', icon: MakeIcon },
                  { name: 'n8n', icon: N8nIcon },
                  { name: 'HubSpot', icon: HubSpotIcon },
                  { name: 'Salesforce', icon: SalesforceIcon },
                ],
              ].map((tool, idx) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={`${tool.name}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200/80 bg-[#FAFAFC] px-4 py-2 text-sm font-semibold text-[#101122] transition-colors hover:border-indigo-300"
                  >
                    <Icon className="h-4.5 w-4.5" />
                    <span>{tool.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
