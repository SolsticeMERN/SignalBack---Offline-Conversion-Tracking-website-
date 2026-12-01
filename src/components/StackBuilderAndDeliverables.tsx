import React, { useState } from 'react';
import { Reveal } from './Reveal';
import {
  Check,
  ArrowUpRight,
  ArrowRight,
  Calculator,
  Link2,
  Users,
  Lock,
  Code2,
  Tag,
  BarChart3,
  ShieldCheck,
  Building2,
  Briefcase,
  Stethoscope,
  Home,
} from 'lucide-react';
import { GoogleAdsIcon, MetaIcon, LinkedInIcon, GA4Icon } from './BrandIcons';

interface StackBuilderProps {
  onOpenAudit: () => void;
}

const DIFFERENCE_TABS = [
  {
    id: 'click-id',
    label: 'Click ID Capture (GCLID, FBCLID, MSCLKID)',
    desc: 'Click IDs and UTMs stored in a first-party cookie and passed into hidden fields on every form, so each CRM lead can be matched to its ad click later.',
    result: 'Every lead ready for offline matching.',
  },
  {
    id: 'enhanced',
    label: 'Enhanced Conversions for Leads',
    desc: 'Even if a cookie expires or an ad blocker strips the click ID, SHA-256 hashed email and phone numbers match the sale back to Google Ads.',
    result: 'Up to 25% higher match rates across iOS & Safari.',
  },
  {
    id: 'stage-based',
    label: 'Stage-Based Conversion Actions',
    desc: 'Separate conversion actions for Qualified Lead, Booked Call, and Closed Won so bidding learns the full funnel without mixing junk leads with buyers.',
    result: 'Algorithms optimise for real sales velocity.',
  },
  {
    id: 'value-bidding',
    label: 'Value-Based Bidding',
    desc: 'Actual deal value and currency are attached to each offline event, unlocking Target ROAS and Maximize Conversion Value bidding.',
    result: 'Ad spend shifts toward your highest-LTV customers.',
  },
  {
    id: 'automated',
    label: 'Automated Uploads',
    desc: 'No manual CSV exports. Webhooks, Make, n8n, Zapier, or Apps Script sync CRM updates automatically with retry queues.',
    result: 'Zero manual work for your sales or marketing team.',
  },
  {
    id: 'ga4-offline',
    label: 'GA4 Offline Events',
    desc: 'Measurement Protocol sends CRM stages and closed revenue back to GA4 using the original client_id and session_id.',
    result: 'True end-to-end attribution inside GA4 reports.',
  },
];

export const StackBuilderAndDeliverables: React.FC<StackBuilderProps> = ({ onOpenAudit }) => {
  const [activeDiff, setActiveDiff] = useState(DIFFERENCE_TABS[0].id);
  const currentDiff = DIFFERENCE_TABS.find((t) => t.id === activeDiff) ?? DIFFERENCE_TABS[0];

  return (
    <>
      {/* 1. Ad Platforms 6-Card Grid (Mailzy Clean White + Featured Iris Border) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#F3F3FE] px-3.5 py-1 text-xs font-bold tracking-wide text-[#5347F2] uppercase">
              Ad Platforms
            </span>
            <h2 className="font-display mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
              Which ad platforms receive your offline conversions?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#646881] sm:text-lg">
              I set up the receiving side too, so Google Ads, Meta, GA4 and every other platform
              correctly match and use your offline data.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Google Ads */}
            <div className="relative rounded-3xl border-2 border-[#5347F2] bg-white p-7 shadow-lg shadow-indigo-500/10">
              <span className="absolute -top-3 right-6 rounded-full bg-[#5347F2] px-3.5 py-0.5 text-xs font-bold text-white shadow-xs">
                Most requested
              </span>
              <div className="flex items-center gap-2.5">
                <GoogleAdsIcon className="h-6 w-6" />
                <h3 className="font-display text-lg font-extrabold text-[#101122]">Google Ads</h3>
              </div>
              <div className="mt-2 text-sm font-bold text-[#5347F2]">Smart Bidding on revenue</div>
              <p className="mt-2 text-sm leading-relaxed text-[#646881]">
                Enhanced Conversions for Leads and GCLID imports, with a separate action for each
                stage and the deal value, so Smart Bidding targets people who act like your buyers.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-medium text-[#101122]">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> GCLID, GBRAID and WBRAID
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Enhanced Conversions for Leads
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Value-based bidding
                </li>
              </ul>
            </div>

            {/* Meta CAPI */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <MetaIcon className="h-6 w-6" />
                <h3 className="font-display text-lg font-extrabold text-[#101122]">
                  Meta Conversions API
                </h3>
              </div>
              <div className="mt-2 text-sm font-bold text-[#101122]">
                Conversion leads optimisation
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#646881]">
                CRM stages sent to Meta through the Conversions API with hashed email and phone, so
                Meta can optimise lead ads and campaigns for quality, not just volume.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-medium text-[#101122]">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> QualifiedLead and Purchase events
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Hashed email and phone
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Lead ID for instant forms
                </li>
              </ul>
            </div>

            {/* Microsoft Ads */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="grid h-6 w-6 grid-cols-2 gap-0.5 p-0.5">
                  <span className="bg-[#F25022]" />
                  <span className="bg-[#7FBA00]" />
                  <span className="bg-[#00A4EF]" />
                  <span className="bg-[#FFB900]" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#101122]">
                  Microsoft Ads
                </h3>
              </div>
              <div className="mt-2 text-sm font-bold text-[#101122]">B2B search</div>
              <p className="mt-2 text-sm leading-relaxed text-[#646881]">
                MSCLKID captured on every lead and uploaded with each stage, important for B2B
                companies reaching corporate buyers on Bing.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-medium text-[#101122]">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> MSCLKID capture
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Offline conversion import
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Value per stage
                </li>
              </ul>
            </div>

            {/* LinkedIn Ads */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <LinkedInIcon className="h-6 w-6" />
                <h3 className="font-display text-lg font-extrabold text-[#101122]">
                  LinkedIn Ads
                </h3>
              </div>
              <div className="mt-2 text-sm font-bold text-[#101122]">Decision makers</div>
              <p className="mt-2 text-sm leading-relaxed text-[#646881]">
                Qualified leads and opportunities synced to LinkedIn through its Conversions API, so
                B2B campaigns optimise toward real decision makers.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-medium text-[#101122]">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> LinkedIn Conversions API
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Qualified lead events
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Hashed email matching
                </li>
              </ul>
            </div>

            {/* TikTok, Snapchat & Pinterest */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#101122] text-xs font-extrabold text-white">
                  ♪
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#101122]">
                  TikTok, Snapchat &amp; Pinterest
                </h3>
              </div>
              <div className="mt-2 text-sm font-bold text-[#101122]">Social offline events</div>
              <p className="mt-2 text-sm leading-relaxed text-[#646881]">
                Offline events for TikTok, Snapchat and Pinterest, so phone orders, store visits and
                consultations count toward those campaigns too.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-medium text-[#101122]">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> TikTok offline events
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Snapchat and Pinterest CAPI
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Hashed customer data
                </li>
              </ul>
            </div>

            {/* GA4 Measurement Protocol */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <GA4Icon className="h-6 w-6" />
                <h3 className="font-display text-lg font-extrabold text-[#101122]">
                  GA4 Measurement Protocol
                </h3>
              </div>
              <div className="mt-2 text-sm font-bold text-[#101122]">Full journey reporting</div>
              <p className="mt-2 text-sm leading-relaxed text-[#646881]">
                Offline milestones sent to GA4 with the original client ID, so reports show the full
                path from website visit to signed contract.
              </p>
              <ul className="mt-5 space-y-2 text-sm font-medium text-[#101122]">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Measurement Protocol events
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Client ID and user ID
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#5347F2]" /> Revenue in GA4 reports
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Iris-Violet Interactive Feature Explorer (Mailzy Gradient System) */}
      <section
        className="py-20 text-white lg:py-28"
        style={{ background: 'linear-gradient(155deg, #6A5FF8 0%, #4E41E8 100%)' }}
      >
        <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
          <div className="text-center">
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold text-white sm:text-5xl">
              What makes this offline tracking setup different.
            </h2>
            <p className="mt-4 text-base text-indigo-100 sm:text-lg">
              Click any feature to see how it works and what it changes for your cost per customer.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {DIFFERENCE_TABS.map((tab) => {
              const isActive = tab.id === activeDiff;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveDiff(tab.id)}
                  className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-white text-[#101122] shadow-md'
                      : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            key={currentDiff.id}
            className="animate-fade-slide mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-7 text-[#101122] shadow-2xl sm:flex-row sm:items-center sm:p-9"
          >
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-extrabold text-[#5347F2] sm:text-2xl">
                {currentDiff.label}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#646881]">{currentDiff.desc}</p>
              <p className="mt-3 text-sm font-bold text-[#101122]">
                <span className="text-[#5347F2]">Result:</span> {currentDiff.result}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:w-52">
              <button
                onClick={onOpenAudit}
                className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#5347F2] py-2 pr-2 pl-5 text-sm font-semibold text-white shadow-sm hover:bg-[#4438DF]"
              >
                <span>Get free audit</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#5347F2]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
              <button
                onClick={onOpenAudit}
                className="flex w-full cursor-pointer items-center justify-between rounded-full border border-slate-200 bg-white py-2 pr-2 pl-5 text-sm font-semibold text-[#101122] hover:bg-slate-50"
              >
                <span>Book strategy call</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#101122] text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Free Offline Conversion Tools & Calculators */}
      <section id="tools" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#F3F3FE] px-3.5 py-1 text-xs font-bold tracking-wide text-[#5347F2] uppercase">
              Calculators &amp; Utilities
            </span>
            <h2 className="font-display mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
              Free offline conversion tools and calculators.
            </h2>
            <p className="mt-4 text-base text-[#646881] sm:text-lg">
              Prepare your data and check your numbers before you change anything. Included with
              every tracking setup.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Dark Midnight Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#0F1126] p-7 text-white shadow-xl lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#9B92FF]">
                    <Calculator className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-extrabold text-white">
                      Ad &amp; ROAS Calculators
                    </div>
                    <div className="text-xs text-indigo-200/75">
                      CPA, ROAS, CAC, LTV and tracking accuracy
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  {[
                    ['Conversion Tracking Accuracy Checker', 'Ad platform leads vs real CRM sales'],
                    ['Tracking Loss Impact Calculator', 'What missing conversions cost you'],
                    ['Target CPA Calculator', 'A tCPA set from your real profit'],
                    ['Target ROAS Calculator', 'The tROAS to enter in Google Ads'],
                    ['Customer Acquisition Cost', 'Cost to win each customer'],
                    ['LTV to CAC Ratio Calculator', 'Is each customer worth the cost?'],
                  ].map(([title, sub]) => (
                    <button
                      key={title}
                      onClick={onOpenAudit}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left transition-colors hover:bg-white/10"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{title}</div>
                        <div className="text-xs text-indigo-200/70">{sub}</div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#9B92FF]" />
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenAudit}
                className="mt-6 flex w-full cursor-pointer items-center justify-between rounded-full bg-[#5347F2] py-2 pr-2 pl-5 text-sm font-semibold text-white hover:bg-[#4438DF]"
              >
                <span>Request custom ROAS audit</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5347F2]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>

            {/* Right 8 Tool Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: Link2,
                  title: 'Offline Conversion Builder',
                  desc: 'Build a clean Google Ads offline upload from CRM data.',
                },
                {
                  icon: Users,
                  title: 'Customer List Hasher',
                  desc: 'Prepare Customer Match lists safely with SHA-256.',
                },
                {
                  icon: Lock,
                  title: 'Hashing Code Generator',
                  desc: 'SHA-256 normalization for email and phone in GTM.',
                },
                {
                  icon: Code2,
                  title: 'Form Tracking Listener',
                  desc: 'GTM listeners for CRM and iframe lead forms.',
                },
                {
                  icon: Tag,
                  title: 'UTM & Click-ID Builder',
                  desc: 'Build tagged links that reach your CRM cleanly.',
                },
                {
                  icon: BarChart3,
                  title: 'GA4 Event Checker',
                  desc: 'Check your GA4 lead and offline revenue events.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Google Ads Audit Tool',
                  desc: 'Check your account and conversion action settings.',
                },
                {
                  icon: Calculator,
                  title: 'Tracking Audit Checklist',
                  desc: 'See which tags fire on your site and what is missing.',
                },
              ].map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.title}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-5"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F3FE] text-[#5347F2]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="font-display mt-3.5 text-base font-bold text-[#101122]">
                      {tool.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#646881]">{tool.desc}</p>
                  </div>
                );
              })}

              <div className="sm:col-span-2">
                <button
                  onClick={onOpenAudit}
                  className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-dashed border-indigo-300 bg-[#F3F3FE]/60 px-5 py-4 text-left transition-colors hover:bg-[#F3F3FE]"
                >
                  <div className="text-sm font-bold text-[#101122]">
                    See all free tools{' '}
                    <span className="font-normal text-[#646881]">
                      · Tracking, GA4, Google Ads, Meta, consent &amp; more
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#5347F2]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 5-Step How It Works + 4-Card Who Needs OCT */}
      <section id="how-it-works" className="bg-[#F7F8FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <Reveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#F3F3FE] px-3.5 py-1 text-xs font-bold tracking-wide text-[#5347F2] uppercase">
                How It Works
              </span>
              <h2 className="font-display mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
                How the offline conversion setup works.
              </h2>
              <p className="mt-3 text-base text-[#646881] sm:text-lg">
                Five clear steps, from audit to a documented handover.
              </p>
            </div>
          </Reveal>

          <div className="relative mt-12">
            {/* Self-Drawing Horizontal Timeline Connector (Desktop) */}
            <svg
              viewBox="0 0 1000 10"
              className="pointer-events-none absolute top-10 right-12 left-12 hidden h-2 w-[calc(100%-6rem)] lg:block"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="5"
                x2="1000"
                y2="5"
                stroke="#C7C3FF"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="animate-dash-flow"
              />
            </svg>

            <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                step: '01',
                title: 'Free Audit',
                desc: 'I review your CRM, forms, click ID capture and current conversion actions.',
              },
              {
                step: '02',
                title: 'Plan Stages',
                desc: 'We agree which pipeline stages and values to send to each platform.',
              },
              {
                step: '03',
                title: 'Capture',
                desc: 'Click IDs, UTMs and hashed contact data saved on every new lead.',
              },
              {
                step: '04',
                title: 'Automate',
                desc: 'CRM or Sheet updates sent to Google Ads, Meta, GA4 and more.',
              },
              {
                step: '05',
                title: 'Verify & Hand Over',
                desc: 'Match rates checked, everything documented and explained.',
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80}>
                <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">
                  <div className="font-display text-2xl font-extrabold text-[#5347F2]">
                    {item.step}
                  </div>
                  <h3 className="font-display mt-3 text-base font-extrabold text-[#101122]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#646881]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
            </div>
          </div>

          {/* Who Needs OCT */}
          <div className="mt-24 text-center">
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-4xl">
              Who needs offline conversion tracking?
            </h2>
            <p className="mt-3 text-base text-[#646881] sm:text-lg">
              Any business where the real sale happens after the form: on a call, in a meeting, by
              email or in person.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                title: 'B2B & SaaS',
                desc: 'Demos and trials tracked through to signed contracts and pipeline value.',
              },
              {
                icon: Briefcase,
                title: 'High-Ticket Services',
                desc: 'Consulting, coaching and agencies that close by call or email.',
              },
              {
                icon: Stethoscope,
                title: 'Clinics & Healthcare',
                desc: 'Enquiries tracked to booked and attended appointments.',
              },
              {
                icon: Home,
                title: 'Real Estate & Finance',
                desc: 'Property, mortgage and insurance leads tracked to closed deals.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3F3FE] text-[#5347F2]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-base font-extrabold text-[#101122]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#646881]">{card.desc}</p>
                  </div>

                  <button
                    onClick={onOpenAudit}
                    className="mt-5 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pr-1 pl-3.5 text-xs font-bold text-[#101122] hover:bg-slate-50"
                  >
                    <span>Get free audit</span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#101122] text-white">
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
