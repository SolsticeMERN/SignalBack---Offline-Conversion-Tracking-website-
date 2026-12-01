import React, { useState } from 'react';
import { FAQS } from '../data/octData';
import { SignalBackLogo } from './BrandIcons';
import {
  Check,
  ArrowUpRight,
  ArrowRight,
  Plus,
  X,
  Sparkles,
  Code2,
  FolderTree,
  Activity,
  Mail,
} from 'lucide-react';

interface PricingAndProofProps {
  onOpenAudit: () => void;
}

const PRICING_PLANS = [
  {
    name: 'Sheet / Starter',
    subtitle: 'Your first offline pipeline',
    prices: { once: '$450', monitor: '$380', agency: '$340' },
    unit: { once: '/ one-time', monitor: '/ setup + monitoring', agency: '/ per client' },
    cta: 'Book Starter',
    featured: false,
    features: [
      '1 CRM or Google Sheet source',
      '1 Ad platform (Google Ads or Meta)',
      'First-party GCLID / FBCLID capture',
      'Up to 3 pipeline conversion stages',
      'Deal value & currency mapping',
      'SHA-256 email & phone hashing',
      'Live test conversion verification',
    ],
  },
  {
    name: 'Full-Stack OCT',
    subtitle: 'Complete multi-platform setup',
    prices: { once: '$850', monitor: '$720', agency: '$640' },
    unit: { once: '/ one-time', monitor: '/ setup + monitoring', agency: '/ per client' },
    cta: 'Book Full-Stack OCT',
    featured: true,
    features: [
      'Any CRM (HubSpot, Salesforce, GHL, Zoho, Pipedrive, Odoo)',
      'Google Ads OCI + Enhanced Conversions',
      'Meta Conversions API (deduplicated)',
      'Microsoft Ads & GA4 Measurement Protocol',
      'Value-based bidding (tROAS) configured',
      'Automated webhooks (Make / n8n / Zapier)',
      'Loom walkthrough & SOP documentation',
      '30 days of post-launch support',
    ],
  },
  {
    name: 'Custom & Agency',
    subtitle: 'High-volume & multi-client teams',
    prices: { once: '$1,450', monitor: '$1,230', agency: '$1,090' },
    unit: { once: '/ custom scope', monitor: '/ setup + monitoring', agency: '/ per client' },
    cta: 'Book Custom Scope',
    featured: false,
    features: [
      'Server-side GTM (Stape) custom container',
      'Multi-touch & recurring LTV updates',
      'Custom API / ERP middleware & retries',
      'Automated error & match-rate alerts',
      'LinkedIn, TikTok & Pinterest CAPI',
      'Customer Match & buyer exclusion lists',
      'White-label agency handover docs',
      'Priority Slack / WhatsApp access',
    ],
  },
];

const TESTIMONIAL_ROWS = [
  [
    {
      initials: 'DR',
      tone: 'bg-rose-100 text-rose-700',
      name: 'Daniel R.',
      role: 'VP Growth · B2B SaaS',
      quote:
        'Within 3 weeks of syncing HubSpot SQLs and Closed-Won values back to Google Ads, our cost per qualified pipeline dropped 41%.',
    },
    {
      initials: 'MT',
      tone: 'bg-sky-100 text-sky-700',
      name: 'Marcus T.',
      role: 'Founder · Home Services',
      quote:
        'Our reps only use a Google Sheet. He wired click-ID capture and automated Sheet-to-Google Ads & Meta CAPI sync in 48 hours.',
    },
    {
      initials: 'SK',
      tone: 'bg-indigo-100 text-indigo-700',
      name: 'Sarah K.',
      role: 'Director · Multi-Location MedSpa',
      quote:
        'Our Meta Event Match Quality jumped from 5.2 to 9.3 after he rebuilt CAPI deduplication and tied GoHighLevel deals to ad spend.',
    },
  ],
  [
    {
      initials: 'KS',
      tone: 'bg-emerald-100 text-emerald-700',
      name: 'Kenji S.',
      role: 'Head of Paid · Fintech',
      quote:
        'Salesforce Lead-to-Opportunity click IDs used to break at conversion. Everything maps cleanly now and tROAS finally scales.',
    },
    {
      initials: 'RM',
      tone: 'bg-violet-100 text-violet-700',
      name: 'Rohan M.',
      role: 'Performance Agency Owner',
      quote:
        'Cleanest GTM and webhook documentation we have ever received. We rolled this exact OCT stack out across six client accounts.',
    },
    {
      initials: 'LM',
      tone: 'bg-amber-100 text-amber-800',
      name: 'Lucas M.',
      role: 'Managing Partner · Legal',
      quote:
        'Retainers take 30 to 45 days to sign. Now Google Ads sees which keywords bring signed retainers instead of cheap form fills.',
    },
  ],
];

export const PricingAndProof: React.FC<PricingAndProofProps> = ({ onOpenAudit }) => {
  const [billing, setBilling] = useState<'once' | 'monitor' | 'agency'>('once');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [checklistEmail, setChecklistEmail] = useState('');
  const [checklistSent, setChecklistSent] = useState(false);

  const handleChecklistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checklistEmail.trim()) {
      setChecklistSent(true);
      setChecklistEmail('');
    }
  };

  return (
    <>
      {/* 1. Mailzy-Style 2-Card Comparison ("Pixel-only guessing, or one clean pipeline.") */}
      <section id="comparison" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
              Pixel-only guessing, or one clean pipeline.
            </h2>
            <p className="mt-4 text-base text-[#646881] sm:text-lg">
              What changes when your ad platforms learn from real CRM sales instead of raw form
              submissions.
            </p>
          </div>

          <div className="relative mt-12 grid items-stretch gap-6 lg:grid-cols-2">
            {/* Soft Ambient Aura behind Right Card */}
            <div
              className="pointer-events-none absolute -top-6 right-4 h-full w-1/2 rounded-full opacity-35 blur-3xl"
              style={{ background: 'radial-gradient(circle, #7C72FF 0%, transparent 70%)' }}
            />

            {/* Left Clean White Card */}
            <div className="relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xs">
              <div>
                <h3 className="font-display text-xl font-extrabold text-[#101122]">
                  Pixel-only tracking
                </h3>
                <p className="mt-1 text-sm text-[#646881]">
                  Optimises for form fills, blind to revenue
                </p>

                <div className="mt-6 divide-y divide-slate-100">
                  {[
                    ['What ads optimise for', 'Any form submit or button click', 'Blind'],
                    ['Click IDs on CRM leads', 'Lost once browser session ends', 'Missing'],
                    ['iOS & ad-blocker loss', '25–45% of conversions dropped', 'Unmatched'],
                    ['Pipeline stage signals', 'One flat Lead event only', 'No quality'],
                    ['Deal value & ROAS', 'No revenue sent to ad platforms', '$0 tracked'],
                  ].map(([title, sub, status]) => (
                    <div key={title} className="flex items-center justify-between gap-4 py-4">
                      <div>
                        <div className="text-[11px] text-[#646881]">{title}</div>
                        <div className="mt-0.5 text-sm font-bold text-[#101122]">{sub}</div>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-slate-400">{status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-5">
                <span className="text-sm font-medium text-[#646881]">Bidding signal</span>
                <span className="font-display text-2xl font-extrabold text-[#101122]">
                  Blind CPA
                </span>
              </div>
            </div>

            {/* Right Signature Iris-Violet Card */}
            <div
              className="relative flex flex-col justify-between rounded-3xl p-8 text-white shadow-xl"
              style={{ background: 'linear-gradient(155deg, #6A5FF8 0%, #4E41E8 100%)' }}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-white">
                      SignalBack OCT
                    </h3>
                    <p className="mt-1 text-sm text-indigo-100">
                      One clean pipeline, every ad platform synced
                    </p>
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold text-white">
                    94%+ Match Rate
                  </span>
                </div>

                <div className="mt-6 divide-y divide-white/15">
                  {[
                    ['What ads optimise for', 'Qualified leads, calls & closed deals', 'Verified'],
                    ['Click IDs on CRM leads', 'GCLID, WBRAID, FBCLID & MSCLKID saved', 'Included'],
                    ['Enhanced Conversions', 'SHA-256 hashed email & phone fallback', 'Included'],
                    ['Pipeline stage signals', 'Separate conversion action per CRM stage', 'Included'],
                    ['Deal value & ROAS', 'Exact closed-won revenue per conversion', 'tROAS Ready'],
                  ].map(([title, sub, status]) => (
                    <div key={title} className="flex items-center justify-between gap-4 py-4">
                      <div>
                        <div className="text-[11px] text-indigo-100/80">{title}</div>
                        <div className="mt-0.5 text-sm font-bold text-white">{sub}</div>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between border-t border-white/20 pt-5">
                <span className="text-sm font-medium text-indigo-100">Bidding signal</span>
                <span className="font-display text-2xl font-extrabold text-white">True ROAS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Mailzy 3-Column Pricing Section */}
      <section id="pricing" className="relative overflow-hidden bg-white py-20 lg:py-28">
        {/* Soft Centered Iris Aura Behind Cards */}
        <div
          className="pointer-events-none absolute top-44 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, #9B92FF 0%, transparent 68%)' }}
        />

        <div className="relative mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
              Every feature on every setup.
            </h2>
            <p className="mt-4 text-base text-[#646881] sm:text-lg">
              Own your tracking infrastructure forever. Pick the scope that fits your CRM and ad
              stack.
            </p>

            {/* Segmented Toggle Pill */}
            <div className="mt-8 inline-flex flex-wrap justify-center rounded-full border border-slate-200/80 bg-white p-1.5 shadow-sm">
              {[
                { id: 'once' as const, label: 'One-time setup' },
                { id: 'monitor' as const, label: 'With monitoring', badge: '-15%' },
                { id: 'agency' as const, label: 'Agency multi-client', badge: '-25%' },
              ].map((opt) => {
                const isActive = billing === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setBilling(opt.id)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#F3F3FE] text-[#101122] shadow-2xs'
                        : 'text-[#646881] hover:text-[#101122]'
                    }`}
                  >
                    {opt.label}
                    {opt.badge && (
                      <span className="ml-1.5 font-bold text-emerald-600">{opt.badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 Cards (Center Featured Card Elevated in Iris-Violet) */}
          <div className="mt-14 grid items-center gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-8 transition-all ${
                  plan.featured
                    ? 'z-10 text-white shadow-2xl shadow-indigo-500/25 lg:-my-5 lg:py-11'
                    : 'border border-slate-200/80 bg-white text-[#101122] shadow-lg shadow-slate-200/40'
                }`}
                style={
                  plan.featured
                    ? { background: 'linear-gradient(160deg, #6E63FA 0%, #4E41E8 100%)' }
                    : undefined
                }
              >
                {plan.featured && (
                  <span className="absolute top-6 right-6 inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold text-white">
                    <Sparkles className="h-3 w-3" />
                    Most popular
                  </span>
                )}

                <h3
                  className={`font-display text-lg font-extrabold ${
                    plan.featured ? 'text-white' : 'text-[#101122]'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-1 text-xs font-medium ${
                    plan.featured ? 'text-indigo-100' : 'text-[#646881]'
                  }`}
                >
                  {plan.subtitle}
                </p>

                <div className="mt-5 flex items-baseline gap-2">
                  <span
                    className={`font-display text-4xl font-extrabold sm:text-5xl ${
                      plan.featured ? 'text-white' : 'text-[#101122]'
                    }`}
                  >
                    {plan.prices[billing]}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      plan.featured ? 'text-indigo-100' : 'text-[#646881]'
                    }`}
                  >
                    {plan.unit[billing]}
                  </span>
                </div>

                {/* Primary Pill CTA with Circular Arrow */}
                <button
                  onClick={onOpenAudit}
                  className={`mt-7 flex w-full cursor-pointer items-center justify-between rounded-full py-2 pr-2 pl-5 text-sm font-semibold transition-all ${
                    plan.featured
                      ? 'bg-white text-[#101122] shadow-md hover:bg-indigo-50'
                      : 'bg-[#5347F2] text-white shadow-sm hover:bg-[#4438DF]'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      plan.featured ? 'bg-[#5347F2] text-white' : 'bg-white text-[#5347F2]'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>

                {/* OR Divider + Free Audit Secondary Pill */}
                <div className="my-5 flex items-center gap-3">
                  <div
                    className={`h-px flex-1 ${plan.featured ? 'bg-white/20' : 'bg-slate-200'}`}
                  />
                  <span
                    className={`text-[10px] font-bold tracking-wider uppercase ${
                      plan.featured ? 'text-indigo-100' : 'text-slate-400'
                    }`}
                  >
                    or
                  </span>
                  <div
                    className={`h-px flex-1 ${plan.featured ? 'bg-white/20' : 'bg-slate-200'}`}
                  />
                </div>

                <div
                  className={`mb-2.5 text-center text-xs font-bold ${
                    plan.featured ? 'text-white' : 'text-[#101122]'
                  }`}
                >
                  Prefer to audit before paying?
                </div>

                <button
                  onClick={onOpenAudit}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-full py-2 pr-2 pl-5 text-xs font-bold transition-all ${
                    plan.featured
                      ? 'border border-white/25 bg-white/15 text-white hover:bg-white/25'
                      : 'border border-slate-200 bg-white text-[#101122] hover:bg-slate-50'
                  }`}
                >
                  <span>Book free 15-min audit</span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${
                      plan.featured ? 'bg-white text-[#5347F2]' : 'bg-[#101122] text-white'
                    }`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>

                {/* Feature Checklist */}
                <ul className="mt-7 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-xs leading-relaxed ${
                        plan.featured ? 'text-indigo-50' : 'text-[#646881]'
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          plan.featured ? 'text-white' : 'text-[#5347F2]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Staggered Wall of Reviews */}
      <section id="testimonials" className="overflow-hidden bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
              What teams say about offline tracking.
            </h2>
            <p className="mt-4 text-base text-[#646881]">
              Founders, growth teams, and agencies who connected CRM revenue back to their ads.
            </p>
          </div>
        </div>

        <div className="fade-edges-x mx-auto mt-12 max-w-[1440px] space-y-5 overflow-hidden px-4">
          {TESTIMONIAL_ROWS.map((row, rIdx) => (
            <div
              key={rIdx}
              className={rIdx === 0 ? 'animate-marquee-left gap-5' : 'animate-marquee-right gap-5'}
            >
              {[...row, ...row].map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-[340px] shrink-0 rounded-2xl border border-slate-200/75 bg-[#FAFAFC] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-md sm:w-[390px]"
                >
                  <p className="text-sm leading-relaxed text-[#646881]">{item.quote}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold ${item.tone}`}
                    >
                      {item.initials}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#101122]">{item.name}</div>
                      <div className="text-[11px] text-[#646881]">{item.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Split Editorial FAQ */}
      <section id="faq" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Heading */}
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-[#101122] sm:text-4xl">
                Questions before you start.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#646881]">
                Book a free audit if yours isn’t listed here. A real conversion tracking specialist
                answers.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-3.5">
                <img
                  src="./images/specialist-warm.jpg"
                  alt="Conversion Tracking Specialist"
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-[#101122]">1-on-1 Audit Available</div>
                  <button
                    onClick={onOpenAudit}
                    className="cursor-pointer text-xs font-semibold text-[#5347F2] hover:underline"
                  >
                    Ask a technical question →
                  </button>
                </div>
              </div>
            </div>

            {/* Right Clean Hairline Accordion */}
            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-base font-bold text-[#101122]">
                        {faq.q}
                      </span>
                      <span className="shrink-0 text-slate-500">
                        {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-[#646881]">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Midnight Indigo CTA + Editorial Footer (Aligned with Iris-Violet System) */}
      <div className="relative overflow-hidden bg-[#0F1126] text-white">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[440px] w-[960px] -translate-x-1/2 opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #5347F2 0%, transparent 70%)' }}
        />

        {/* Final CTA + 3D Pipeline IDE Preview */}
        <section className="relative mx-auto max-w-[1160px] px-6 pt-20 pb-20 sm:px-10 lg:pt-28 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="relative z-10 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-[#5347F2]/20 px-3.5 py-1.5 text-xs font-semibold text-indigo-200">
                <Sparkles className="h-3.5 w-3.5 text-[#8A80FF]" />
                <span>Ship Your Tracking</span>
              </div>

              <h2 className="font-display mt-6 text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl">
                Your smarter ad bidding starts now.
              </h2>

              <p className="mt-5 max-w-md text-base leading-relaxed text-indigo-100/75">
                Connect HubSpot, Salesforce, GoHighLevel, or a Google Sheet directly to Google Ads,
                Meta CAPI, and GA4. Zero dev hassle, value-based bidding ready.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenAudit}
                  className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#5347F2] py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-[#4438DF]"
                >
                  <span>Get a free tracking audit</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5347F2]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>

            {/* Right Angled 3D Split IDE / Pipeline Preview */}
            <div className="relative lg:col-span-7">
              <div className="relative mx-auto max-w-[660px] select-none lg:translate-x-6">
                <div
                  className="overflow-hidden rounded-2xl border border-indigo-400/30 bg-[#141736] shadow-[0_30px_90px_rgba(4,7,28,0.85)]"
                  style={{
                    transform: 'perspective(1200px) rotateY(-12deg) rotateX(6deg) rotateZ(-3deg)',
                  }}
                >
                  <div className="grid grid-cols-12 border-b border-white/10 bg-[#1B1F48] text-xs font-semibold text-indigo-200">
                    <div className="col-span-5 flex items-center gap-2 border-r border-white/10 px-4 py-3">
                      <FolderTree className="h-3.5 w-3.5 text-[#8A80FF]" />
                      <span>Pipeline Tree</span>
                    </div>
                    <div className="col-span-7 flex items-center justify-between px-4 py-3">
                      <span className="flex items-center gap-2 text-white">
                        <Code2 className="h-3.5 w-3.5 text-[#8A80FF]" />
                        <span>Payload</span>
                      </span>
                      <span className="font-mono text-[10px] text-emerald-400">200 OK</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 text-xs">
                    <div className="col-span-5 space-y-2 border-r border-white/10 bg-[#111430] p-4 font-mono text-[11px] text-indigo-200/75">
                      <div className="text-[#9B92FF]">▾ CRM / Lead Source</div>
                      <div className="pl-3 text-white">▾ # HubSpot_Deal</div>
                      <div className="pl-6 text-indigo-200/60">▸ gclid_capture</div>
                      <div className="pl-6 text-indigo-200/60">▸ fbc_fbp_cookie</div>
                      <div className="pl-3 text-white">▾ Stage_Trigger</div>
                      <div className="pl-6 text-emerald-400">▸ Qualified_SQL</div>
                      <div className="pl-6 text-[#9B92FF]">▸ Closed_Won ($)</div>
                      <div className="pl-3 text-white">▾ Ad_Destinations</div>
                      <div className="pl-6 text-indigo-200/60">▸ Google_Ads_OCI</div>
                      <div className="pl-6 text-indigo-200/60">▸ Meta_CAPI_v21</div>
                      <div className="pl-6 text-indigo-200/60">▸ GA4_Measurement</div>
                    </div>

                    <div className="col-span-7 bg-[#0D1028] p-4 font-mono text-[11px] leading-relaxed">
                      <div>
                        <span className="text-indigo-300">import</span>{' '}
                        <span className="text-white">{'{ syncOfflineSale }'}</span>{' '}
                        <span className="text-indigo-300">from</span>{' '}
                        <span className="text-emerald-400">'@oct/sync-engine'</span>;
                      </div>
                      <div className="mt-2 text-indigo-300/50">// Triggered when CRM stage = Won</div>
                      <div>
                        <span className="text-indigo-300">export async function</span>{' '}
                        <span className="text-sky-300">uploadConversion</span>
                        <span className="text-white">(deal) {'{'}</span>
                      </div>
                      <div className="pl-3 text-white">
                        <span className="text-indigo-300">return</span>{' '}
                        <span className="text-sky-300">syncOfflineSale</span>({'{'}
                      </div>
                      <div className="pl-6 text-indigo-100">
                        gclid: <span className="text-[#9B92FF]">'Cj0KCQiA...9xK2P'</span>,
                      </div>
                      <div className="pl-6 text-indigo-100">
                        fbc: <span className="text-[#9B92FF]">'fb.1.17329.IwAR3x'</span>,
                      </div>
                      <div className="pl-6 text-indigo-100">
                        stage: <span className="text-emerald-400">'closed_won'</span>,
                      </div>
                      <div className="pl-6 text-indigo-100">
                        value: <span className="text-sky-300">8400.00</span>,
                      </div>
                      <div className="pl-6 text-indigo-100">
                        hashedEmail: <span className="text-indigo-300/80">sha256(deal.email)</span>,
                      </div>
                      <div className="pl-3 text-white">{'});'}</div>
                      <div className="text-white">{'}'}</div>
                    </div>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-x-0 -bottom-6 h-28 bg-gradient-to-t from-[#0F1126] via-[#0F1126]/85 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="footer" className="relative border-t border-white/10 pt-14 pb-8">
          <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3">
                  <SignalBackLogo className="h-9 w-9 shrink-0" />
                  <span className="font-display text-lg font-extrabold tracking-tight text-white">
                    SignalBack<span className="text-[#7C72FF]">.</span>
                  </span>
                </div>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-indigo-200/75">
                  SignalBack keeps every CRM sale and ad click in sync, so your ads bid for real
                  customers.
                </p>

                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    onClick={onOpenAudit}
                    aria-label="Book Audit"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-white/5 text-indigo-200 transition-colors hover:border-[#7C72FF] hover:text-white"
                  >
                    <Activity className="h-4 w-4" />
                  </button>
                  <button
                    onClick={onOpenAudit}
                    aria-label="Email Specialist"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/10 bg-white/5 text-indigo-200 transition-colors hover:border-[#7C72FF] hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-white uppercase">
                    Platforms
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-sm text-indigo-200/75">
                    <li>
                      <a href="#dashboard" className="transition-colors hover:text-white">
                        Google Ads OCI
                      </a>
                    </li>
                    <li>
                      <a href="#dashboard" className="transition-colors hover:text-white">
                        Meta CAPI
                      </a>
                    </li>
                    <li>
                      <a href="#dashboard" className="transition-colors hover:text-white">
                        Microsoft Ads
                      </a>
                    </li>
                    <li>
                      <a href="#dashboard" className="transition-colors hover:text-white">
                        GA4 Import
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-wider text-white uppercase">
                    CRMs &amp; Sheets
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-sm text-indigo-200/75">
                    <li>
                      <a href="#pipelines" className="transition-colors hover:text-white">
                        HubSpot &amp; Salesforce
                      </a>
                    </li>
                    <li>
                      <a href="#pipelines" className="transition-colors hover:text-white">
                        GoHighLevel &amp; Zoho
                      </a>
                    </li>
                    <li>
                      <a href="#pipelines" className="transition-colors hover:text-white">
                        Pipedrive &amp; Odoo
                      </a>
                    </li>
                    <li>
                      <a href="#pipelines" className="transition-colors hover:text-white">
                        Google Sheets
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-wider text-white uppercase">
                    Resources
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-sm text-indigo-200/75">
                    <li>
                      <a href="#comparison" className="transition-colors hover:text-white">
                        Compare
                      </a>
                    </li>
                    <li>
                      <a href="#pricing" className="transition-colors hover:text-white">
                        Setup Pricing
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="transition-colors hover:text-white">
                        FAQ
                      </a>
                    </li>
                    <li>
                      <button
                        onClick={onOpenAudit}
                        className="cursor-pointer text-left font-semibold text-[#8A80FF] hover:underline"
                      >
                        Book Audit →
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-4">
                <h4 className="text-sm font-bold text-white">
                  Get the free OCT setup checklist
                </h4>
                {checklistSent ? (
                  <div className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-xs font-medium text-emerald-300">
                    ✓ Checklist &amp; GTM click-ID script sent to your inbox.
                  </div>
                ) : (
                  <form onSubmit={handleChecklistSubmit} className="mt-3">
                    <div className="flex items-center rounded-xl border border-indigo-400/25 bg-[#16193A] p-1.5 focus-within:border-[#7C72FF]">
                      <input
                        type="email"
                        required
                        value={checklistEmail}
                        onChange={(e) => setChecklistEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full bg-transparent px-3 py-1.5 text-sm text-white placeholder-indigo-300/60 focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Send checklist"
                        className="flex h-9 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#5347F2] text-white transition-colors hover:bg-[#4438DF]"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
                <p className="mt-2 text-xs text-indigo-200/60">
                  Zero spam. Includes click-ID persistence &amp; CRM field map.
                </p>
              </div>
            </div>

            <div className="relative mt-16 pt-8 pb-4 text-center">
              <div className="relative z-10 text-xs leading-relaxed text-indigo-200/60">
                <div>© {new Date().getFullYear()} SignalBack.io</div>
                <div className="font-semibold text-indigo-100">Offline Conversion Tracking</div>
                <div>Send real CRM sales back to every ad platform.</div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none relative mt-2 overflow-hidden select-none">
            <div className="font-display text-center text-[18vw] leading-[0.78] font-extrabold tracking-tighter text-indigo-300/[0.06] sm:text-[15vw] lg:text-[13.5rem]">
              SignalBack
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};
