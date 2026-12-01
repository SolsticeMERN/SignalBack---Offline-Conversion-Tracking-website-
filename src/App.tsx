import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustProofBar } from './components/TrustProofBar';
import { AttributionDashboard } from './components/AttributionDashboard';
import { SpecialistAndTrust } from './components/SpecialistAndTrust';
import { PipelineExplorer } from './components/PipelineExplorer';
import { SyncArchitecture } from './components/SyncArchitecture';
import { StackBuilderAndDeliverables } from './components/StackBuilderAndDeliverables';
import { PricingAndProof } from './components/PricingAndProof';
import { AuditModal } from './components/AuditModal';

export function App() {
  const [auditOpen, setAuditOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#101122]">
      <Navbar onOpenAudit={() => setAuditOpen(true)} />
      <main>
        <HeroSection onOpenAudit={() => setAuditOpen(true)} />
        <TrustProofBar />
        <AttributionDashboard />
        <SpecialistAndTrust onOpenAudit={() => setAuditOpen(true)} />
        <PipelineExplorer onOpenAudit={() => setAuditOpen(true)} />
        <SyncArchitecture />
        <StackBuilderAndDeliverables onOpenAudit={() => setAuditOpen(true)} />
        <PricingAndProof onOpenAudit={() => setAuditOpen(true)} />
      </main>
      <AuditModal isOpen={auditOpen} onClose={() => setAuditOpen(false)} />
    </div>
  );
}

export default App;
