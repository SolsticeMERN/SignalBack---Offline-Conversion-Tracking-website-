export interface CrmPipeline {
  id: string;
  name: string;
  shortTag: string;
  captureMethod: string;
  triggerStages: string[];
  clickIdsCaptured: string[];
  syncTransport: string;
  turnaround: string;
  description: string;
  samplePayload: Record<string, string | number>;
}

export const CRM_PIPELINES: CrmPipeline[] = [
  {
    id: 'hubspot',
    name: 'HubSpot',
    shortTag: 'Native + API',
    captureMethod: 'Hidden form properties + HubSpot tracking cookie / UTM & Click-ID script',
    triggerStages: ['SQL / Qualified Lead', 'Demo Booked', 'Closed Won (+ Deal Amount)'],
    clickIdsCaptured: ['gclid', 'wbraid', 'gbraid', 'fbclid', 'msclkid', 'ga_client_id'],
    syncTransport: 'HubSpot Workflows -> Server-Side Webhook / Make / Direct API',
    turnaround: '3–5 business days',
    description:
      'Every contact stores the original click ID and hashed first-party identifiers. When a deal moves to Qualified or Closed Won, the exact deal revenue fires back to Google Ads, Meta CAPI, and GA4.',
    samplePayload: {
      crm_source: 'hubspot_deal_stage',
      stage: 'closedwon',
      conversion_value: 8400,
      currency: 'USD',
      gclid: 'Cj0KCQiA...9xK2P',
      fbc: 'fb.1.17329018.IwAR3x',
      hashed_email: 'sha256:8f4e2a...91c0',
      destinations: 'Google Ads OCI, Meta CAPI, GA4 MP',
    },
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    shortTag: 'Enterprise',
    captureMethod: 'Web-to-Lead / custom Lead & Opportunity fields mapped on conversion',
    triggerStages: ['Lead Qualified', 'Opportunity Created', 'Closed Won (+ Amount)'],
    clickIdsCaptured: ['gclid', 'wbraid', 'fbclid', 'msclkid', 'ga_client_id'],
    syncTransport: 'Salesforce Flow / Outbound Message -> Google Ads & Meta CAPI',
    turnaround: '5–7 business days',
    description:
      'Lead-to-Opportunity field mapping preserves original ad click IDs across long B2B sales cycles (up to 90 days) so multi-touch enterprise deals feed directly into value-based bidding.',
    samplePayload: {
      crm_source: 'salesforce_opportunity',
      stage: 'Closed Won',
      conversion_value: 24500,
      currency: 'USD',
      gclid: 'EAIaIQob...7mLpQ',
      msclkid: '4f91a2c8...11be',
      hashed_phone: 'sha256:3c19b7...44d2',
      destinations: 'Google Ads OCI, Microsoft Ads, GA4',
    },
  },
  {
    id: 'gohighlevel',
    name: 'GoHighLevel',
    shortTag: 'Agency Favorite',
    captureMethod: 'GHL custom fields + hidden form/calendar inputs + GTM first-party script',
    triggerStages: ['Appointment Confirmed', 'Showed Up', 'Won Opportunity (+ Value)'],
    clickIdsCaptured: ['gclid', 'fbclid', '_fbp', '_fbc', 'msclkid'],
    syncTransport: 'GHL Workflow Webhook -> Server-Side Stape / Make / CAPI',
    turnaround: '2–4 business days',
    description:
      'Built for agencies, clinics, and local service businesses. Automatically separates tire-kickers from booked, showed, and closed patients or clients inside GHL.',
    samplePayload: {
      crm_source: 'ghl_pipeline_webhook',
      stage: 'Won Opportunity',
      conversion_value: 3200,
      currency: 'USD',
      fbclid: 'IwZXh0bg...99aLm',
      fbc: 'fb.1.17329044.IwZXh0',
      gclid: 'Cj0KCQiA...4vRtY',
      destinations: 'Meta CAPI, Google Ads OCI',
    },
  },
  {
    id: 'zoho',
    name: 'Zoho CRM',
    shortTag: 'Deluge / API',
    captureMethod: 'Zoho Forms / Webforms hidden fields + GTM persistence cookie',
    triggerStages: ['Qualification', 'Proposal Sent', 'Closed Won (+ Revenue)'],
    clickIdsCaptured: ['gclid', 'wbraid', 'fbclid', 'msclkid', 'ga_client_id'],
    syncTransport: 'Zoho Workflow + Deluge Webhook -> Ad Platform APIs',
    turnaround: '3–5 business days',
    description:
      'Maps custom click ID fields from Zoho Leads through to Contacts and Deals without losing attribution when your sales team updates records.',
    samplePayload: {
      crm_source: 'zoho_deals_module',
      stage: 'Closed Won',
      conversion_value: 5600,
      currency: 'USD',
      gclid: 'Cj0KCQiA...8wPzQ',
      hashed_email: 'sha256:9d21f0...77a1',
      destinations: 'Google Ads OCI, Meta CAPI, GA4',
    },
  },
  {
    id: 'pipedrive',
    name: 'Pipedrive',
    shortTag: 'Sales-First',
    captureMethod: 'Pipedrive Web Forms / Typeform / Gravity Forms -> Custom Deal Fields',
    triggerStages: ['Qualified', 'Meeting Scheduled', 'Deal Won (+ Deal Value)'],
    clickIdsCaptured: ['gclid', 'fbclid', 'msclkid', 'ga_client_id'],
    syncTransport: 'Pipedrive Automation Webhook -> Google Ads, Meta & GA4',
    turnaround: '2–4 business days',
    description:
      'Every time a rep drags a deal card to Qualified or Won, the exact deal value and original click ID are dispatched automatically within seconds.',
    samplePayload: {
      crm_source: 'pipedrive_deal_updated',
      stage: 'Deal Won',
      conversion_value: 6900,
      currency: 'USD',
      gclid: 'EAIaIQob...2kLmN',
      ga_client_id: '194827103.17329011',
      destinations: 'Google Ads OCI, GA4 MP',
    },
  },
  {
    id: 'odoo',
    name: 'Odoo',
    shortTag: 'ERP & CRM',
    captureMethod: 'Odoo Website forms / custom x_gclid & x_fbclid CRM fields',
    triggerStages: ['Qualified', 'Proposition', 'Won (+ Expected/Actual Revenue)'],
    clickIdsCaptured: ['gclid', 'fbclid', 'msclkid', 'ga_client_id'],
    syncTransport: 'Odoo Automated Action (Webhook / Python) -> Ad APIs',
    turnaround: '4–6 business days',
    description:
      'Connects Odoo CRM and Sales Orders directly to your ad accounts, so invoiced or won revenue trains Google Ads and Meta bidding algorithms.',
    samplePayload: {
      crm_source: 'odoo_crm_lead',
      stage: 'Won',
      conversion_value: 11200,
      currency: 'USD',
      gclid: 'Cj0KCQiA...5nVbX',
      msclkid: '8a31c90f...42dc',
      destinations: 'Google Ads OCI, Microsoft Ads, GA4',
    },
  },
  {
    id: 'sheets',
    name: 'Google Sheets',
    shortTag: 'Fastest Setup',
    captureMethod: 'Form/CRM export or webhook row -> Google Sheet with Click ID columns',
    triggerStages: ['Status: Qualified', 'Status: Call Booked', 'Status: Closed Paid (+ Amount)'],
    clickIdsCaptured: ['gclid', 'wbraid', 'gbraid', 'fbclid', 'msclkid', 'email/phone'],
    syncTransport: 'Native Google Ads Sheet Schedule + Apps Script -> Meta CAPI & GA4',
    turnaround: '24–48 hours',
    description:
      'No complex CRM? No problem. Your team simply updates a dropdown ("Closed Paid") and enters the sale amount in a Google Sheet — my automation syncs it to Google Ads, Meta, and GA4.',
    samplePayload: {
      crm_source: 'google_sheets_row_48',
      stage: 'Closed Paid',
      conversion_value: 2950,
      currency: 'USD',
      gclid: 'Cj0KCQiA...1qZxW',
      hashed_email: 'sha256:6b88e4...12f9',
      destinations: 'Google Ads OCI, Meta CAPI, GA4 MP',
    },
  },
];

export const CONVERSION_EVENTS = [
  {
    id: 'EVT-9041',
    leadName: 'Apex Dental Group',
    source: 'HubSpot',
    clickId: 'gclid: Cj0KCQ...9xK2',
    stage: 'Closed Won',
    value: '$6,400',
    platforms: ['Google Ads', 'GA4'],
    status: 'Synced · 98% match',
  },
  {
    id: 'EVT-9040',
    leadName: 'Meridian Logistics',
    source: 'Salesforce',
    clickId: 'msclkid: 4f91a2...11be',
    stage: 'Qualified SQL',
    value: '$1,500',
    platforms: ['Microsoft Ads', 'GA4'],
    status: 'Synced · 96% match',
  },
  {
    id: 'EVT-9039',
    leadName: 'Elevate MedSpa',
    source: 'GoHighLevel',
    clickId: 'fbc: fb.1.1732...IwZX',
    stage: 'Booked & Paid',
    value: '$2,850',
    platforms: ['Meta CAPI', 'GA4'],
    status: 'Synced · 9.4/10 EMQ',
  },
  {
    id: 'EVT-9038',
    leadName: 'Nordic Solar Co.',
    source: 'Google Sheets',
    clickId: 'gclid: EAIaIQ...7mLp',
    stage: 'Closed Deal',
    value: '$14,200',
    platforms: ['Google Ads', 'Meta CAPI'],
    status: 'Synced · 99% match',
  },
  {
    id: 'EVT-9037',
    leadName: 'Vanguard Legal',
    source: 'Pipedrive',
    clickId: 'gclid: Cj0KCQ...4vRt',
    stage: 'Retainer Signed',
    value: '$4,500',
    platforms: ['Google Ads', 'GA4'],
    status: 'Synced · 97% match',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'What ad algorithms optimise for',
    standard: 'Every form submit or button click (including spam & tire-kickers)',
    oct: 'Qualified leads, booked calls & closed deals with real revenue',
  },
  {
    feature: 'Bidding strategy unlocked',
    standard: 'Maximize Conversions (flat CPA, blind to deal size)',
    oct: 'Value-Based Bidding (Target ROAS / Max Conversion Value)',
  },
  {
    feature: 'Attribution after iOS14 & ad blockers',
    standard: 'Browser cookies drop 25–45% of conversions',
    oct: 'Server-side Click ID + SHA-256 hashed PII (94%+ match rate)',
  },
  {
    feature: 'Long sales cycles (7–90 days)',
    standard: 'Missed completely once the browser session expires',
    oct: 'Click IDs stored in CRM/Sheet & uploaded weeks later',
  },
  {
    feature: 'GA4 & multi-platform alignment',
    standard: 'GA4 shows form fills; CRM shows completely different revenue',
    oct: 'CRM revenue & pipeline stages mirrored in GA4, Google, Meta & Bing',
  },
];

export const PACKAGES = [
  {
    name: 'Sheet / Single-CRM Starter',
    price: '$450',
    cadence: 'one-time setup',
    badge: 'Fastest Launch',
    description: 'Ideal if you track leads in Google Sheets or a single CRM and run Google Ads or Meta.',
    features: [
      'Click-ID capture script (GCLID, FBCLID, MSCLKID)',
      '1 CRM or Google Sheet -> 1 Ad Platform',
      'Up to 3 pipeline stages (Qualified, Booked, Won)',
      'Real deal value + currency mapping',
      'End-to-end live test & verification',
    ],
    highlighted: false,
  },
  {
    name: 'Full-Stack Multi-Platform OCT',
    price: '$850',
    cadence: 'one-time setup',
    badge: 'Most Popular',
    description: 'Complete offline conversion architecture across Google Ads, Meta CAPI, Microsoft Ads & GA4.',
    features: [
      'Any CRM (HubSpot, GHL, Salesforce, Zoho, Pipedrive, Odoo)',
      'Google Ads OCI + Enhanced Conversions for Leads',
      'Meta Conversions API (CAPI) with deduplication',
      'GA4 Measurement Protocol + Microsoft Ads sync',
      'Value-based bidding configuration & 30-day support',
    ],
    highlighted: true,
  },
  {
    name: 'Custom API & Agency Partner',
    price: '$1,450+',
    cadence: 'custom scope',
    badge: 'Enterprise / Multi-Client',
    description: 'For multi-location brands, custom backends, ERP/Odoo pipelines, or agencies scaling clients.',
    features: [
      'Custom server-side GTM / API / webhook middleware',
      'Multi-touch & partial/recurring revenue updates',
      'Automated error monitoring & retry queue',
      'White-label SOP documentation for your team',
      'Priority Slack/WhatsApp engineering support',
    ],
    highlighted: false,
  },
];

export const FAQS = [
  {
    q: 'How does Offline Conversion Tracking work if my leads close weeks after clicking an ad?',
    a: 'When a visitor lands on your site, a lightweight script captures their ad click IDs (gclid, wbraid, gbraid, fbclid, msclkid, ga_client_id) into first-party cookies and hidden form fields. Those IDs are saved permanently on the contact record in your CRM or Google Sheet. Even if the deal closes 45 or 80 days later, the automation sends the original click ID and deal value back to the ad platform.',
  },
  {
    q: 'Can we start with just a Google Sheet instead of a full CRM?',
    a: 'Yes! Many clients start with a structured Google Sheet. Whenever your sales rep changes a row status to "Qualified" or "Closed Won" and enters the revenue amount, the sheet automatically syncs to Google Ads, Meta CAPI, and GA4 without manual CSV uploads.',
  },
  {
    q: 'Will this break my existing browser pixel or double-count conversions?',
    a: 'No. I configure proper event_id deduplication for Meta CAPI and separate primary/secondary conversion actions in Google Ads so you can transition smoothly to value-based bidding without inflating or duplicating conversion counts.',
  },
  {
    q: 'What access do you need from me to set everything up?',
    a: 'Typically I need standard/admin access to Google Tag Manager, your CRM (or Google Sheet), Google Ads, Meta Events Manager, and GA4. I never need your credit card or billing details, and all PII (email/phone) is SHA-256 hashed before transmission.',
  },
  {
    q: 'How long does the complete setup take?',
    a: 'Google Sheet setups take 24–48 hours. Full CRM setups (HubSpot, GoHighLevel, Pipedrive, Zoho, Salesforce, Odoo) across Google Ads, Meta, Microsoft Ads, and GA4 typically take 3–5 business days including live test verification.',
  },
];

