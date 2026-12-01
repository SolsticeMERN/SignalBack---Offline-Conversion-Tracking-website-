import React, { useState } from 'react';
import { CRM_PIPELINES } from '../data/octData';
import { Reveal } from './Reveal';
import { Check, ArrowUpRight, Radio } from 'lucide-react';
import {
  HubSpotIcon,
  SalesforceIcon,
  ZohoIcon,
  GHLIcon,
  PipedriveIcon,
  GoogleSheetsIcon,
  GoogleAdsIcon,
  MetaIcon,
  N8nIcon,
} from './BrandIcons';

interface PipelineExplorerProps {
  onOpenAudit: () => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  hubspot: HubSpotIcon,
  salesforce: SalesforceIcon,
  zoho: ZohoIcon,
  gohighlevel: GHLIcon,
  pipedrive: PipedriveIcon,
  odoo: PipedriveIcon,
  sheets: GoogleSheetsIcon,
};

export const PipelineExplorer: React.FC<PipelineExplorerProps> = ({ onOpenAudit }) => {
  const [selectedId, setSelectedId] = useState(CRM_PIPELINES[0].id);
  const [pingStatus, setPingStatus] = useState<'idle' | 'syncing' | 'done'>('idle');
  const active = CRM_PIPELINES.find((c) => c.id === selectedId) ?? CRM_PIPELINES[0];

  const handleSelectCrm = (id: string) => {
    setSelectedId(id);
    setPingStatus('idle');
  };

  const handleTestPing = () => {
    setPingStatus('syncing');
    setTimeout(() => setPingStatus('done'), 650);
  };

  return (
    <section id="pipelines" className="relative overflow-hidden bg-[#F7F8FC] py-20 lg:py-28">
      <div
        className="animate-ambient-drift pointer-events-none absolute top-24 left-1/2 h-[420px] w-[540px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #9B92FF 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-[1160px] px-6 sm:px-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#F3F3FE] px-3.5 py-1 text-xs font-bold tracking-wide text-[#5347F2] uppercase">
              CRM Integrations
            </span>
            <h2 className="font-display mt-4 text-3xl leading-[1.1] font-extrabold tracking-tight text-[#101122] sm:text-5xl">
              Connect any CRM or Google Sheet.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#646881] sm:text-lg">
              I integrate all major CRMs, and a simple Google Sheet if you do not use one. Click
              your CRM to see how the sync works.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2.5 lg:col-span-4">
              {CRM_PIPELINES.map((crm) => {
                const isSelected = crm.id === selectedId;
                const Icon = ICON_MAP[crm.id] ?? HubSpotIcon;
                return (
                  <button
                    key={crm.id}
                    onClick={() => handleSelectCrm(crm.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl px-5 py-4 text-left text-base font-bold transition-all duration-200 ${
                      isSelected
                        ? 'translate-x-1 bg-[#5347F2] text-white shadow-lg shadow-indigo-500/20'
                        : 'border border-slate-200/80 bg-white text-[#101122] hover:translate-x-0.5 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-2xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span>{crm.name}</span>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-indigo-100' : 'text-[#646881]'
                      }`}
                    >
                      {crm.turnaround}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <div
                key={active.id}
                className="animate-fade-slide flex h-full flex-col justify-between rounded-3xl p-8 text-white shadow-xl sm:p-10"
                style={{ background: 'linear-gradient(155deg, #6A5FF8 0%, #4E41E8 100%)' }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-bold text-white">
                      {active.name} · {active.shortTag}
                    </div>

                    {/* Interactive Test Sync Ping */}
                    <button
                      onClick={handleTestPing}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <Radio
                        className={`h-3.5 w-3.5 ${
                          pingStatus === 'syncing'
                            ? 'animate-ping text-amber-300'
                            : pingStatus === 'done'
                              ? 'text-emerald-300'
                              : 'text-white'
                        }`}
                      />
                      {pingStatus === 'idle' && 'Simulate live sync'}
                      {pingStatus === 'syncing' && 'Dispatching webhook...'}
                      {pingStatus === 'done' && '200 OK · Synced in 138ms'}
                    </button>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                    {active.name} Offline Conversion Tracking
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-indigo-100">
                    {active.description}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      ...active.triggerStages,
                      `Capture: ${active.clickIdsCaptured.slice(0, 4).join(', ')}`,
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/15"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#101122] shadow-2xs">
                      <GoogleAdsIcon className="h-4 w-4" /> Google Ads
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#101122] shadow-2xs">
                      <MetaIcon className="h-4 w-4" /> Meta CAPI
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#101122] shadow-2xs">
                      <N8nIcon className="h-4 w-4" /> n8n / Make
                    </span>
                  </div>

                  <button
                    onClick={onOpenAudit}
                    className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white py-2 pr-2 pl-5 text-sm font-bold text-[#101122] shadow-md transition-colors hover:bg-indigo-50"
                  >
                    <span>Set up {active.name} OCT</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5347F2] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
