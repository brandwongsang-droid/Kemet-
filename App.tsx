
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Terminal } from './components/Terminal';
import { LandingPage } from './components/LandingPage';
import { OrgManagement } from './components/OrgManagement';
import { HRManagement } from './components/HRManagement';
import { FinanceManagement } from './components/FinanceManagement';
import { ProcurementManagement } from './components/ProcurementManagement';
import { LegalManagement } from './components/LegalManagement';
import { DataFabric } from './components/DataFabric';
import { ExplorationManagement } from './components/ExplorationManagement';
import { DrillingManagement } from './components/DrillingManagement';
import { ProductionManagement } from './components/ProductionManagement';
import { LogisticsManagement } from './components/LogisticsManagement';
import { CustodyManagement } from './components/CustodyManagement';
import { TerminalManagement } from './components/TerminalManagement';
import { RefineryManagement } from './components/RefineryManagement';
import { TransformationManagement } from './components/TransformationManagement';
import { WorkflowManagement } from './components/WorkflowManagement';
import { IntelligenceManagement } from './components/IntelligenceManagement';
import { OrchestratorManagement } from './components/OrchestratorManagement';
import { IntegrationHub } from './components/IntegrationHub';
import { AppBuilder } from './components/AppBuilder';
import { FieldOperations } from './components/FieldOperations';
import { SentinelManagement } from './components/SentinelManagement';
import { MaintenanceScheduler } from './components/MaintenanceScheduler';
import { PredictiveMaintenance } from './components/PredictiveMaintenance';
import { JEPAWorldModel } from './components/JEPAWorldModel';
import { CommandCenter } from './components/CommandCenter';
import { BlockchainAudit } from './components/BlockchainAudit';
import { HILManagement } from './components/HILManagement';
import { AssetPLM } from './components/AssetPLM';
import { Marketplace } from './components/Marketplace';
import { MiningIntelligence } from './components/MiningIntelligence';
import { ISRDashboard } from './components/ISRDashboard';
import { TradingManagement } from './components/TradingManagement';
import { GovernanceManagement } from './components/GovernanceManagement';
import { DistributionManagement } from './components/DistributionManagement';
import { SalesCRM } from './components/SalesCRM';
import { MarketingSuite } from './components/MarketingSuite';
import { WebExperience } from './components/WebExperience';
import { ProductivityHub } from './components/ProductivityHub';
import { KeylessSecurityArchitecture } from './components/KeylessSecurityArchitecture';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Asset, TelemetryEvent, UserRole } from './types';
import { securityFabric } from './services/securityFabric';

const INITIAL_ASSETS: Asset[] = [
  { id: 'KM-001', name: 'ZAGROS DRILL-A', type: 'DRILL', status: 'ACTIVE', efficiency: 94.2, location: '32.4279° N, 53.6880° E', moleculeFlow: 450 },
  { id: 'KM-002', name: 'MAINLINE-X1', type: 'PIPELINE', status: 'ANOMALY', efficiency: 78.5, location: 'TRANS-ZAGROS SECTOR 4', moleculeFlow: 420 },
  { id: 'KM-003', name: 'Basra REFINERY 04', type: 'REFINERY', status: 'ACTIVE', efficiency: 91.8, location: '30.5081° N, 47.7835° E', moleculeFlow: 1200 },
  { id: 'KM-004', name: 'LOGISTICS UNIT #88', type: 'HUMAN', status: 'ACTIVE', efficiency: 88.0, location: 'MOBILE', moleculeFlow: 0 },
  { id: 'KM-005', name: 'RETAIL OUTLET 902', type: 'PUMP', status: 'ACTIVE', efficiency: 99.1, location: 'DUBAI MARINA', moleculeFlow: 45 }
];

const TELEMETRY_SOURCES = ['DRILL-A', 'LOGISTICS-GPS', 'CUSTODY-TERM', 'REFINERY-OPS', 'TERMINAL-TNK', 'TRADING-DESK', 'AI-FOUNDRY', 'SENTINEL-X', 'HIL-SYNC', 'SATELLITE-SAR', 'ISR-BETA-9'];
const TELEMETRY_MESSAGES = [
  'Molecule flow stabilized at 450L/s',
  'GPS_TRK-901: Position drift detected',
  'PLM: Component fatigue threshold reached',
  'HIL: Signal phase lag synchronized',
  'SENTINEL: Threat isolated in Zone 4',
  'SAR: New disturbance detected in Eastern Sector Forest',
  'ISR: Recovery Ph stabilized at 2.14'
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('OVERVIEW');
  const [userRole, setUserRole] = useState<UserRole>('ENTERPRISE_ADMIN');
  const [telemetry, setTelemetry] = useState<TelemetryEvent[]>([]);
  const [stressMode, setStressMode] = useState(false);
  const [encryptionActive, setEncryptionActive] = useState(true);

  const generateEvent = useCallback(() => {
    const event = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString('en-GB', { hour12: false }),
      source: TELEMETRY_SOURCES[Math.floor(Math.random() * TELEMETRY_SOURCES.length)],
      type: Math.random() > 0.95 ? 'ALERT' : 'DATA',
      message: TELEMETRY_MESSAGES[Math.floor(Math.random() * TELEMETRY_MESSAGES.length)],
      value: Math.random() * 100
    } as TelemetryEvent;
    
    securityFabric.generateTruthAnchor(event);
    return event;
  }, []);

  useEffect(() => {
    const intervalTime = stressMode ? 50 : 2000;
    const batchSize = stressMode ? 10 : 1;

    const interval = setInterval(() => {
      const newEvents = Array.from({ length: batchSize }).map(() => generateEvent());
      setTelemetry(prev => [...newEvents, ...prev].slice(0, 100));
    }, intervalTime);

    return () => clearInterval(interval);
  }, [stressMode, generateEvent]);

  // Handle auto-switch active tab if current role loses access
  useEffect(() => {
    setActiveTab('OVERVIEW');
  }, [userRole]);

  const renderContent = () => {
    switch (activeTab) {
      case 'COMMAND_CENTER': return <CommandCenter assets={INITIAL_ASSETS} telemetry={telemetry} />;
      case 'BLOCKCHAIN_AUDIT': return <BlockchainAudit assets={INITIAL_ASSETS} />;
      case 'WORLD_MODEL': return <JEPAWorldModel assets={INITIAL_ASSETS} />;
      case 'SECURITY_ARCH': return <KeylessSecurityArchitecture />;
      case 'SALES_CRM': return <SalesCRM />;
      case 'MARKETING_SUITE': return <MarketingSuite />;
      case 'WEB_EXP': return <WebExperience />;
      case 'PRODUCTIVITY': return <ProductivityHub />;
      case 'ISR_OPERATIONS': return <ISRDashboard assets={INITIAL_ASSETS} />;
      case 'MINING_INTEL': return <MiningIntelligence assets={INITIAL_ASSETS} />;
      case 'TRADING': return <TradingManagement />;
      case 'GOVERNANCE': return <GovernanceManagement />;
      case 'DISTRIBUTION': return <DistributionManagement assets={INITIAL_ASSETS} />;
      case 'MARKETPLACE': return <Marketplace />;
      case 'ASSET_PLM': return <AssetPLM assets={INITIAL_ASSETS} />;
      case 'ORG_MANAGEMENT': return <OrgManagement />;
      case 'HR_MANAGEMENT': return <HRManagement assets={INITIAL_ASSETS} />;
      case 'FINANCE_MANAGEMENT': return <FinanceManagement assets={INITIAL_ASSETS} />;
      case 'PROCUREMENT_MANAGEMENT': return <ProcurementManagement assets={INITIAL_ASSETS} />;
      case 'LEGAL_MANAGEMENT': return <LegalManagement />;
      case 'DATA_FABRIC': return <DataFabric assets={INITIAL_ASSETS} />;
      case 'EXPLORATION': return <ExplorationManagement assets={INITIAL_ASSETS} />;
      case 'DRILLING': return <DrillingManagement assets={INITIAL_ASSETS} />;
      case 'PRODUCTION': return <ProductionManagement assets={INITIAL_ASSETS} />;
      case 'LOGISTICS': return <LogisticsManagement />;
      case 'CUSTODY': return <CustodyManagement />;
      case 'TERMINAL': return <TerminalManagement assets={INITIAL_ASSETS} />;
      case 'REFINERY': return <RefineryManagement assets={INITIAL_ASSETS} />;
      case 'LINEAGE': return <TransformationManagement />;
      case 'WORKFLOWS': return <WorkflowManagement />;
      case 'INTELLIGENCE': return <IntelligenceManagement />;
      case 'ORCHESTRATOR': return <OrchestratorManagement />;
      case 'INTEGRATION': return <IntegrationHub />;
      case 'APP_BUILDER': return <AppBuilder />;
      case 'FIELD_OPS': return <FieldOperations assets={INITIAL_ASSETS} />;
      case 'SENTINEL': return <SentinelManagement />;
      case 'PREDICTIVE_MAINTENANCE': return <PredictiveMaintenance assets={INITIAL_ASSETS} telemetry={telemetry} />;
      case 'MAINTENANCE': return <MaintenanceScheduler assets={INITIAL_ASSETS} />;
      case 'HIL_SIM': return <HILManagement />;
      case 'ASSETS': return <Dashboard assets={INITIAL_ASSETS} activeTab={activeTab} telemetry={telemetry} />;
      case 'OVERVIEW':
      default:
        return <LandingPage assets={INITIAL_ASSETS} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className={`flex h-screen text-black select-none overflow-hidden font-sans transition-colors duration-500 ${stressMode ? 'bg-[#fff0f0]' : 'bg-[#f7f7f7]'}`}>
        <div className={`scanline ${stressMode ? 'opacity-20' : 'opacity-10'}`}></div>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userRole={userRole} />
        <div className="flex flex-col flex-1 overflow-hidden border-l-4 border-black">
          <Header 
            activeTab={activeTab} 
            systemStress={stressMode} 
            userRole={userRole} 
            setUserRole={setUserRole} 
          />
          <main className="flex-1 overflow-y-auto p-6 relative">
            {stressMode && (
              <div className="absolute top-0 left-0 w-full h-1 bg-red-600 animate-pulse z-50"></div>
            )}
            {renderContent()}
          </main>
          <footer className="h-10 border-t-4 border-black bg-black text-white flex items-center px-6 justify-between text-[11px] tracking-widest uppercase font-black shrink-0">
            <div className="flex gap-8">
              <button 
                onClick={() => setStressMode(!stressMode)}
                className={`flex items-center gap-2 px-2 py-0.5 border ${stressMode ? 'bg-red-600 border-white text-white' : 'border-white/20 text-white/40'} transition-all`}
              >
                STRESS_MODE: {stressMode ? 'HIGH_LOAD' : 'NOMINAL'}
              </button>
              <span className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${encryptionActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                GHOST_LOCKED: {encryptionActive ? 'ACTIVE' : 'FAIL'}
              </span>
              <span className="hidden md:block">ENTROPY: {securityFabric.getEntropyState()}</span>
            </div>
            <div className="flex gap-4">
              <span className="opacity-40">MEM_REG: {(Math.random() * 100 + 400).toFixed(0)}MB</span>
              <span>TRUTH_ANCHOR_v1.4 // KEMET_CORE</span>
            </div>
          </footer>
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default App;
