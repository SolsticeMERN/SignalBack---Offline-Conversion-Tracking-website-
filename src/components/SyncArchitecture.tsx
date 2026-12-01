import React from 'react';
import { Reveal } from './Reveal';
import {
  HubSpotIcon,
  ZohoIcon,
  GoogleSheetsIcon,
  GoogleAdsIcon,
  MetaIcon,
  GA4Icon,
  StapeIcon,
  ZapierIcon,
  MakeIcon,
  N8nIcon,
  GTMIcon,
} from './BrandIcons';

export const SyncArchitecture: React.FC = () => {
  return (
    <section id="roi" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Clean Mailzy-Styled Sync Layer Diagram with Traveling Packets */}
          <Reveal className="lg:col-span-6">
            <div className="relative rounded-3xl border border-slate-200/80 bg-[#F3F3FE] p-5 sm:p-6">
              <div className="grid items-center gap-3 sm:grid-cols-12">
                {/* YOUR CRM */}
                <div className="space-y-3 sm:col-span-4">
                  <div className="text-[11px] font-bold tracking-widest text-[#646881] uppercase">
                    Your CRM
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                    <HubSpotIcon className="h-6 w-6 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#101122]">
                        HubSpot &amp; Salesforce
                      </div>
                      <div className="text-[11px] text-[#646881]">Lifecycle &amp; deals</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                    <ZohoIcon className="h-6 w-6 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#101122]">
                        Zoho, GHL, Pipedrive
                      </div>
                      <div className="text-[11px] text-[#646881]">Pipeline updates</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                    <GoogleSheetsIcon className="h-6 w-6 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#101122]">Google Sheets</div>
                      <div className="text-[11px] text-[#646881]">Status column</div>
                    </div>
                  </div>
                </div>

                {/* Sync Layer Center (Iris-Violet Card + Animated Signal Bar) */}
                <div className="relative sm:col-span-4">
                  {/* Animated Traveling Signal Packets */}
                  <div className="pointer-events-none absolute top-1/2 -left-3 hidden h-1 w-4 -translate-y-1/2 overflow-hidden sm:block">
                    <span className="animate-packet block h-1.5 w-1.5 rounded-full bg-[#5347F2]" />
                  </div>
                  <div className="pointer-events-none absolute top-1/2 -right-3 hidden h-1 w-4 -translate-y-1/2 overflow-hidden sm:block">
                    <span
                      className="animate-packet block h-1.5 w-1.5 rounded-full bg-emerald-500"
                      style={{ animationDelay: '0.9s' }}
                    />
                  </div>

                  <div
                    className="flex flex-col items-center justify-center rounded-2xl px-3 py-6 text-center text-white shadow-xl"
                    style={{ background: 'linear-gradient(160deg, #6A5FF8 0%, #4E41E8 100%)' }}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
                      <StapeIcon className="h-7 w-7" />
                    </div>
                    <div className="font-display mt-3 text-base font-extrabold text-white">
                      Sync layer
                    </div>
                    <div className="mt-1 text-[11px] text-indigo-100">
                      click ID · hashed data · value
                    </div>
                    <div className="mt-3.5 flex gap-1.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white p-1 transition-transform hover:scale-110">
                        <ZapierIcon className="h-full w-full" />
                      </div>
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white p-1 transition-transform hover:scale-110">
                        <MakeIcon className="h-full w-full" />
                      </div>
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white p-1 transition-transform hover:scale-110">
                        <N8nIcon className="h-full w-full" />
                      </div>
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white p-1 transition-transform hover:scale-110">
                        <GTMIcon className="h-full w-full" />
                      </div>
                    </div>
                    <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                      qualified → booked → won
                    </div>
                  </div>
                </div>

                {/* YOUR AD PLATFORMS */}
                <div className="space-y-3 sm:col-span-4">
                  <div className="text-[11px] font-bold tracking-widest text-[#646881] uppercase">
                    Your Ad Platforms
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                    <GoogleAdsIcon className="h-6 w-6 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#101122]">Google Ads</div>
                      <div className="text-[11px] text-[#646881]">Enhanced Conversions</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                    <MetaIcon className="h-6 w-6 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#101122]">Meta CAPI</div>
                      <div className="text-[11px] text-[#646881]">CRM lead events</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white p-3 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                    <GA4Icon className="h-6 w-6 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#101122]">GA4 &amp; more</div>
                      <div className="text-[11px] text-[#646881]">Microsoft, LinkedIn, TikTok</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Why Is OCT Critical for Your ROI? */}
          <Reveal delay={120} className="lg:col-span-6">
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-4xl">
              Why offline conversion tracking matters for ROI.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#646881] sm:text-base">
              Website pixels only see the form fill. High-ticket services and B2B companies often
              close deals by phone or email weeks after the first click, so the ad platforms treat
              your best campaigns as if they brought nothing. Offline conversion tracking closes
              that gap and trains bidding on paying customers.
            </p>

            <div className="mt-7 space-y-5">
              {[
                {
                  num: '1',
                  title: 'Bid for customers, not leads',
                  desc: 'Google and Meta learn which clicks turn into qualified leads and sales.',
                },
                {
                  num: '2',
                  title: 'True ROAS and CPA',
                  desc: 'See real revenue per campaign, keyword and ad, not just lead counts.',
                },
                {
                  num: '3',
                  title: 'Better audiences',
                  desc: 'Exclude converted customers and build lookalikes from your best buyers.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="group flex items-start gap-4 rounded-2xl p-2 transition-colors hover:bg-[#F7F8FC]"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F3FE] text-sm font-extrabold text-[#5347F2] transition-colors group-hover:bg-[#5347F2] group-hover:text-white">
                    {item.num}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#101122]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#646881]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
