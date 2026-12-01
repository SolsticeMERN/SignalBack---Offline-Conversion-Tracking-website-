import React, { useState } from 'react';
import { Reveal } from './Reveal';
import {
  Activity,
  Users,
  Filter,
  TrendingUp,
  Share2,
  Cpu,
  ShieldCheck,
  DollarSign,
  Info,
} from 'lucide-react';

const SIDEBAR_TABS = [
  { id: 'overview', label: 'Offline Overview', icon: Activity },
  { id: 'crm', label: 'Leads by CRM', icon: Users },
  { id: 'status', label: 'Lead Status', icon: Filter },
  { id: 'google', label: 'Google Ads', icon: TrendingUp },
  { id: 'meta', label: 'Meta CAPI', icon: Share2 },
  { id: 'health', label: 'Automation Health', icon: Cpu },
  { id: 'quality', label: 'Data Quality', icon: ShieldCheck },
  { id: 'revenue', label: 'Revenue & ROAS', icon: DollarSign },
];

const TAB_METRICS: Record<
  string,
  {
    title: string;
    subtitle: string;
    kpis: { label: string; value: string; delta: string }[];
  }
> = {
  overview: {
    title: 'Offline Conversions Overview',
    subtitle: 'CRM outcomes sent back to every ad platform with the original click ID and value',
    kpis: [
      { label: 'CRM leads', value: '2,640', delta: '+19.6%' },
      { label: 'Offline conversions uploaded', value: '3,070', delta: '+32.4%' },
      { label: 'Match rate', value: '94.6%', delta: '+6.8 pts' },
      { label: 'Closed revenue matched', value: '$642,800', delta: '+28.9%' },
    ],
  },
  crm: {
    title: 'Leads Synced by CRM Source',
    subtitle: 'Breakdown of HubSpot, Salesforce, GoHighLevel, and Google Sheet lead syncs',
    kpis: [
      { label: 'HubSpot & Salesforce', value: '1,420', delta: '+24.1%' },
      { label: 'GoHighLevel & Zoho', value: '810', delta: '+18.5%' },
      { label: 'Google Sheets sync', value: '410', delta: '+14.2%' },
      { label: 'Click ID preserved', value: '97.2%', delta: '+4.1 pts' },
    ],
  },
  status: {
    title: 'Pipeline Stage Progression',
    subtitle: 'Every stage fires a dedicated conversion action so bidding prioritises buyers',
    kpis: [
      { label: 'Qualified leads (SQL)', value: '1,284', delta: '+21.3%' },
      { label: 'Booked & showed calls', value: '818', delta: '+29.0%' },
      { label: 'Closed won deals', value: '296', delta: '+34.8%' },
      { label: 'Avg deal value', value: '$2,171', delta: '+12.4%' },
    ],
  },
  google: {
    title: 'Google Ads OCI & Enhanced Conversions',
    subtitle: 'GCLID, WBRAID, GBRAID + SHA-256 hashed PII feeding Target ROAS bidding',
    kpis: [
      { label: 'GCLID uploads', value: '1,642', delta: '+27.4%' },
      { label: 'Enhanced Leads match', value: '95.8%', delta: '+8.2 pts' },
      { label: 'Google Ads ROAS', value: '4.9x', delta: '+1.4x' },
      { label: 'Cost per SQL', value: '$68', delta: '-31%' },
    ],
  },
  meta: {
    title: 'Meta Conversions API (CRM Events)',
    subtitle: 'Deduplicated Lead, Schedule & Purchase events with high Event Match Quality',
    kpis: [
      { label: 'CAPI events sent', value: '1,117', delta: '+30.2%' },
      { label: 'Event Match Quality', value: '9.4 / 10', delta: '+2.6 pts' },
      { label: 'FBC / FBP preserved', value: '92.8%', delta: '+9.5 pts' },
      { label: 'Meta verified ROAS', value: '4.2x', delta: '+1.1x' },
    ],
  },
  health: {
    title: 'Automation & Webhook Health',
    subtitle: 'Real-time queue monitoring across Make, Zapier, n8n, and Stape sGTM',
    kpis: [
      { label: 'Webhook uptime', value: '99.98%', delta: 'Healthy' },
      { label: 'Avg sync latency', value: '1.8 sec', delta: '-0.4s' },
      { label: 'Failed retries', value: '0', delta: '100% clean' },
      { label: 'Daily API calls', value: '4,820', delta: 'Normal' },
    ],
  },
  quality: {
    title: 'First-Party Data Quality & Hashing',
    subtitle: 'SHA-256 normalization for email, phone, and click IDs prior to platform upload',
    kpis: [
      { label: 'SHA-256 email coverage', value: '99.4%', delta: '+3.2 pts' },
      { label: 'E.164 phone formatted', value: '96.1%', delta: '+5.4 pts' },
      { label: 'Duplicate events blocked', value: '100%', delta: 'event_id' },
      { label: '90-day cookie retention', value: 'Active', delta: 'First-party' },
    ],
  },
  revenue: {
    title: 'Closed Revenue & True ROAS',
    subtitle: 'Actual CRM deal revenue attributed back to ad campaigns and keywords',
    kpis: [
      { label: 'Total CRM revenue', value: '$642,800', delta: '+28.9%' },
      { label: 'Ad spend tracked', value: '$138,400', delta: 'Verified' },
      { label: 'Blended true ROAS', value: '4.64x', delta: '+1.3x' },
      { label: 'Payback period', value: '19 days', delta: '-8 days' },
    ],
  },
};

const BAR_DATA = [
  [92, 68],
  [84, 72],
  [105, 88],
  [96, 76],
  [112, 95],
  [98, 84],
  [118, 99],
  [108, 92],
  [124, 108],
  [115, 101],
  [132, 118],
  [128, 114],
];

const DONUT_PLATFORMS = [
  { name: 'Google Ads', pct: '53.5%', short: '53%', color: 'bg-[#5347F2]' },
  { name: 'Meta', pct: '36.4%', short: '36%', color: 'bg-[#9B92FF]' },
  { name: 'Microsoft Ads', pct: '7.0%', short: '7%', color: 'bg-emerald-500' },
  { name: 'LinkedIn', pct: '3.1%', short: '3%', color: 'bg-slate-400' },
];

export const AttributionDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [chartType, setChartType] = useState<'bars' | 'line'>('bars');
  const [hoveredPlatform, setHoveredPlatform] = useState(0);
  const current = TAB_METRICS[activeTab] ?? TAB_METRICS.overview;
  const activeDonut = DONUT_PLATFORMS[hoveredPlatform] ?? DONUT_PLATFORMS[0];

  return (
    <section id="dashboard" className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Subtle Ambient Drifting Iris Aura */}
      <div
        className="animate-ambient-drift pointer-events-none absolute top-40 left-1/2 h-[480px] w-[960px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #9B92FF 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Heading */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
            What happens when your CRM talks to your ads.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#646881] sm:text-lg">
            Click through Overview, Leads by CRM, Lead Status, Google Ads, Meta CAPI, Automation
            Health, Data Quality and Revenue to see CRM sales flowing back to every ad platform.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-medium text-[#646881] shadow-2xs sm:text-sm">
            <Info className="h-4 w-4 text-[#5347F2]" />
            <span>
              <strong className="font-bold text-[#5347F2]">Demo dashboard</strong> with sample data.
              Yours is built on your own CRM, Google Sheet and ad platform data.
            </span>
          </div>
        </div>
        </Reveal>

        {/* Clean Mailzy-Styled Browser Frame */}
        <Reveal delay={120}>
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_70px_rgba(16,17,34,0.08)]">
          {/* Clean Chrome Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-[#FAFAFC] px-5 py-3.5">
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
                <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
                <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              </div>
              <div className="rounded-lg border border-slate-200/70 bg-white px-3.5 py-1 text-xs font-semibold text-[#101122]">
                app.signalback.io/offline-conversions
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                LIVE SYNC
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[#646881]">
                Last 30 days
              </span>
              <span className="rounded-full bg-[#F3F3FE] px-3 py-1 text-xs font-bold text-[#5347F2]">
                Sample Data
              </span>
            </div>
          </div>

          {/* Dashboard Body: Sidebar + Main */}
          <div className="grid lg:grid-cols-12">
            {/* Left Sidebar */}
            <aside className="border-b border-slate-100 bg-[#F7F8FC] p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="mb-3 px-3 text-[11px] font-bold tracking-wider text-[#646881] uppercase">
                Offline Tracking
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1">
                {SIDEBAR_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-[#5347F2] text-white shadow-sm'
                          : 'text-[#646881] hover:bg-white hover:text-[#101122]'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-slate-400'
                        }`}
                      />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="p-6 sm:p-8 lg:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#101122]">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#646881]">{current.subtitle}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Synced 5s ago
                </span>
              </div>

              {/* 4 KPI Cards with Self-Drawing Iris Sparklines */}
              <div key={activeTab} className="animate-fade-slide mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {current.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="text-xs font-medium text-[#646881]">{kpi.label}</div>
                    <div className="font-display mt-1.5 text-2xl font-extrabold text-[#101122]">
                      {kpi.value}
                    </div>
                    <div className="mt-2 inline-flex rounded-full bg-[#F3F3FE] px-2.5 py-0.5 text-xs font-bold text-[#5347F2]">
                      ▲ {kpi.delta}
                    </div>
                    <svg viewBox="0 0 120 24" className="mt-3 h-5 w-full" fill="none">
                      <path
                        d="M2 20 Q 28 18, 45 14 T 85 9 T 118 4"
                        stroke="#5347F2"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="animate-self-draw"
                      />
                    </svg>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="mt-6 grid gap-5 lg:grid-cols-12">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-sm font-bold text-[#101122]">
                        Conversions uploaded vs matched
                      </span>
                      <div className="flex items-center gap-3 text-xs text-[#646881]">
                        <span className="flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[#5347F2]" /> Uploaded
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" /> Matched
                        </span>
                      </div>
                    </div>
                    <div className="inline-flex rounded-full border border-slate-200 bg-[#F7F8FC] p-0.5 text-xs font-semibold">
                      <button
                        onClick={() => setChartType('line')}
                        className={`cursor-pointer rounded-full px-3 py-1 ${
                          chartType === 'line'
                            ? 'bg-white text-[#101122] shadow-2xs'
                            : 'text-[#646881]'
                        }`}
                      >
                        Line
                      </button>
                      <button
                        onClick={() => setChartType('bars')}
                        className={`cursor-pointer rounded-full px-3 py-1 ${
                          chartType === 'bars'
                            ? 'bg-white text-[#101122] shadow-2xs'
                            : 'text-[#646881]'
                        }`}
                      >
                        Bars
                      </button>
                    </div>
                  </div>

                  {chartType === 'bars' ? (
                    <div className="mt-6 flex h-40 items-end justify-between gap-2 border-b border-slate-100 px-2 pb-2">
                      {BAR_DATA.map(([up, mat], idx) => (
                        <div
                          key={idx}
                          className="group relative flex h-full flex-1 items-end justify-center gap-1"
                        >
                          <div className="pointer-events-none absolute -top-6 rounded bg-[#101122] px-1.5 py-0.5 text-[10px] font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
                            {mat}/{up}
                          </div>
                          <div
                            style={{ height: `${(up / 140) * 100}%` }}
                            className="w-2.5 rounded-t bg-[#5347F2] transition-all duration-300 group-hover:bg-[#4438DF]"
                          />
                          <div
                            style={{ height: `${(mat / 140) * 100}%` }}
                            className="w-2.5 rounded-t bg-emerald-500 transition-all duration-300 group-hover:bg-emerald-400"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <svg viewBox="0 0 400 130" className="mt-6 h-40 w-full" fill="none">
                      <path
                        d="M10 95 L45 85 L80 70 L115 78 L150 60 L185 68 L220 48 L255 55 L290 38 L325 44 L360 25 L390 28"
                        stroke="#5347F2"
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="animate-self-draw"
                      />
                      <path
                        d="M10 105 L45 96 L80 82 L115 88 L150 72 L185 79 L220 62 L255 68 L290 52 L325 58 L360 40 L390 42"
                        stroke="#10B981"
                        strokeWidth="3"
                        strokeLinecap="round"
                        className="animate-self-draw"
                      />
                    </svg>
                  )}
                  <div className="mt-2 flex justify-between text-[11px] text-slate-400">
                    <span>Nov 2</span>
                    <span>Nov 12</span>
                    <span>Nov 22</span>
                    <span>Nov 30</span>
                  </div>
                </div>

                {/* Donut Chart */}
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 lg:col-span-5">
                  <div className="font-display text-sm font-bold text-[#101122]">
                    Uploads by ad platform
                  </div>
                  <div className="mt-5 flex items-center gap-5">
                    <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                      <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="4.5"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#5347F2"
                          strokeWidth="4.5"
                          strokeDasharray="53.5 100"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#9B92FF"
                          strokeWidth="4.5"
                          strokeDasharray="36.4 100"
                          strokeDashoffset="-53.5"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#10B981"
                          strokeWidth="4.5"
                          strokeDasharray="10.1 100"
                          strokeDashoffset="-89.9"
                        />
                      </svg>
                      <div className="absolute text-center transition-all">
                        <div className="font-display text-lg font-extrabold text-[#101122]">
                          {activeDonut.short}
                        </div>
                        <div className="text-[10px] font-medium text-[#646881]">
                          {activeDonut.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 space-y-1.5 text-xs">
                      {DONUT_PLATFORMS.map((row, idx) => (
                        <button
                          key={row.name}
                          onMouseEnter={() => setHoveredPlatform(idx)}
                          onClick={() => setHoveredPlatform(idx)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1 transition-colors ${
                            hoveredPlatform === idx ? 'bg-[#F3F3FE]' : 'hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2 font-medium text-[#646881]">
                            <span className={`h-2.5 w-2.5 rounded-full ${row.color}`} />
                            {row.name}
                          </span>
                          <span className="font-bold text-[#101122]">{row.pct}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Summary Table */}
              <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200/80">
                <div className="flex items-center justify-between bg-[#F7F8FC] px-4 py-3">
                  <span className="font-display text-sm font-bold text-[#101122]">
                    Offline conversions by stage and platform
                  </span>
                  <span className="rounded-full bg-[#F3F3FE] px-2.5 py-0.5 text-xs font-bold text-[#5347F2]">
                    Last 30 days
                  </span>
                </div>
                <table className="w-full text-left text-sm">
                  <thead className="border-y border-slate-100 bg-white text-xs font-bold text-[#646881] uppercase">
                    <tr>
                      <th className="px-4 py-2.5">CRM Stage</th>
                      <th className="px-4 py-2.5">Google Ads</th>
                      <th className="px-4 py-2.5">Meta</th>
                      <th className="px-4 py-2.5">Microsoft Ads</th>
                      <th className="px-4 py-2.5">LinkedIn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#101122]">Qualified lead</td>
                      <td className="px-4 py-3 text-[#646881]">702</td>
                      <td className="px-4 py-3 text-[#646881]">468</td>
                      <td className="px-4 py-3 text-[#646881]">80</td>
                      <td className="px-4 py-3 text-[#646881]">34</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#101122]">
                        Booked call / meeting
                      </td>
                      <td className="px-4 py-3 text-[#646881]">430</td>
                      <td className="px-4 py-3 text-[#646881]">296</td>
                      <td className="px-4 py-3 text-[#646881]">64</td>
                      <td className="px-4 py-3 text-[#646881]">28</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#5347F2]">
                        Closed won (+ revenue)
                      </td>
                      <td className="px-4 py-3 font-bold text-[#5347F2]">164 ($348k)</td>
                      <td className="px-4 py-3 font-bold text-[#5347F2]">98 ($212k)</td>
                      <td className="px-4 py-3 font-bold text-[#5347F2]">22 ($54k)</td>
                      <td className="px-4 py-3 font-bold text-[#5347F2]">12 ($28.8k)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
