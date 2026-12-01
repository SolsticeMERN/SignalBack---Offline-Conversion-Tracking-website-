import React, { useState } from 'react';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuditModal: React.FC<AuditModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [crm, setCrm] = useState('HubSpot');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="./images/specialist-warm.jpg"
              alt="Conversion Tracking Specialist"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-xs"
            />
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-950">
                Book Your Free OCT Audit
              </h3>
              <p className="text-xs text-slate-500">
                Get a custom CRM-to-Ad-Platform tracking blueprint
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="font-display mt-4 text-xl font-extrabold text-slate-950">
              Audit Request Received!
            </h4>
            <p className="mt-2 text-sm text-slate-600">
              Thanks{name ? `, ${name}` : ''}. I’ll review your{' '}
              <strong className="text-slate-900">{crm}</strong> setup and reach out to{' '}
              <strong className="text-slate-900">{email || 'your email'}</strong> within 24 hours
              with your exact offline conversion roadmap.
            </p>
            <button
              onClick={resetAndClose}
              className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-slate-950 px-6 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              Back to Page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">Your Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Work Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  CRM or Lead Sheet *
                </label>
                <select
                  value={crm}
                  onChange={(e) => setCrm(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
                >
                  <option value="HubSpot">HubSpot</option>
                  <option value="Salesforce">Salesforce</option>
                  <option value="GoHighLevel">GoHighLevel</option>
                  <option value="Zoho CRM">Zoho CRM</option>
                  <option value="Pipedrive">Pipedrive</option>
                  <option value="Odoo">Odoo</option>
                  <option value="Google Sheet">Google Sheet</option>
                  <option value="Other CRM">Other CRM / Custom</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">Website URL</label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourcompany.com"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                Which ad platforms &amp; sales stages do you want to track?
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Google Ads + Meta CAPI, send Qualified Leads and Closed Deals with revenue..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#5347F2] py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#4438DF]"
            >
              <span>Request free OCT audit</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#5347F2]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

