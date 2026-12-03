
export type UserRole = 'ENTERPRISE_ADMIN' | 'MANAGER' | 'EMPLOYEE' | 'CUSTOMER';

export type AssetType = 'DRILL' | 'PIPELINE' | 'REFINERY' | 'PUMP' | 'HUMAN' | 'CONTRACT' | 'TRUCK' | 'BARGE' | 'STORAGE_TANK' | 'TERMINAL' | 'RETAIL_STATION' | 'WAREHOUSE' | 'DEPOT' | 'MINE' | 'BOREHOLE_ARRAY' | 'EXCAVATOR';

export interface BlockchainTransaction {
  hash: string;
  blockNumber: number;
  timestamp: string;
  assetId: string;
  fromId: string;
  toId: string;
  volume: number;
  type: 'TRANSFER' | 'MINT' | 'BURN' | 'MAINTENANCE';
  anomalyScore: number;
}

export interface AuditProof {
  transactionHash: string;
  verifierId: string;
  conclusion: 'GENUINE' | 'FRAUDULENT' | 'SUSPICIOUS';
  rationale: string;
  proofHash: string;
}

export interface ProductionStatus {
  module: string;
  isLocked: boolean;
  ledgerAnchored: boolean;
  lastAudit: string;
  readinessScore: number;
}

export interface PaaSConnector {
  id: string;
  externalSystem: 'SAP' | 'ORACLE' | 'SCADA' | 'IOT_HUB';
  latencyMs: number;
  syncStatus: 'SYNCHRONIZED' | 'DRIFT' | 'DISCONNECTED';
  throughput: string;
}

export interface WorldModelState {
  timestamp: string;
  predictedLatent: number[];
  actualLatent: number[];
  physicsDelta: number; 
  maskingRatio: number;
  causalityScore: number;
}

export interface JEPAAnomaly {
  id: string;
  assetId: string;
  type: 'PHYSICS_VIOLATION' | 'TEMPORAL_DRIFT' | 'CAUSAL_BREAK';
  description: string;
  latentCoordinates: [number, number, number];
  confidence: number;
}

export interface BOMComponent {
  id: string;
  name: string;
  partNumber: string;
  manufacturer: string;
  installDate: string;
  expectedLifespanDays: number;
  status: 'OPERATIONAL' | 'DEGRADED' | 'CRITICAL';
}

export interface CloudModule {
  id: string;
  name: string;
  version: string;
  developer: string;
  category: 'ANALYTICS' | 'COMPLIANCE' | 'AUTOMATION' | 'LOGIC';
  priceModel: 'SUBSCRIPTION' | 'PER_BARREL' | 'OPEN_SOURCE';
}

export interface TelemetryEvent {
  id: string;
  timestamp: string;
  source: string;
  type: 'INFO' | 'ALERT' | 'CRITICAL' | 'DATA';
  message: string;
  value?: number;
}

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'ANOMALY';
  efficiency: number;
  location: string;
  moleculeFlow: number; 
}

export interface FailurePrediction {
  assetId: string;
  failureProbability: number;
  remainingUsefulLifeDays: number;
  predictedFailureMode: string;
  recommendedAction: string;
  confidenceScore: number;
  criticalSensors: string[];
}

export interface MaintenanceHistory {
  id: string;
  taskId: string;
  performedAt: string;
  performedBy: string;
  notes: string;
  status: 'SUCCESS' | 'ISSUES_FOUND';
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: 'PROSPECT' | 'QUALIFIED' | 'PROPOSAL' | 'NEGOTIATION' | 'CLOSED';
  aiScore: number;
  lastContact: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  type: 'EMAIL' | 'SMS' | 'SOCIAL' | 'EVENT';
  status: 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'COMPLETED';
  reach: number;
  conversion: number;
  spend: number;
}

export interface WebsiteAnalytics {
  page: string;
  visits: number;
  conversions: number;
  bounceRate: number;
}

export interface ApprovalRequest {
  id: string;
  requester: string;
  type: 'EXPENSE' | 'PROCUREMENT' | 'ACCESS' | 'BUDGET';
  amount?: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface ISRSite extends Asset {
  phLevel: number;
  solutionFlowRate: number;
  injectionPressure: number;
  mineralYield: number;
}

export interface MiningIncident {
  id: string;
  type: 'ILLEGAL_SITE' | 'FOREIGN_INCURSION' | 'SATELLITE_DETECTION';
  location: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'REPORTED' | 'UNDER_INVESTIGATION' | 'CLOSED' | 'RAIDED';
  timestamp: string;
}

export interface ExpansionPhase {
  phase: string;
  targetBPD: number;
  completionDate: string;
  readiness: number;
}

export interface CNGTanker extends Asset {
  fuelType: 'CNG';
  payloadLitres: number;
  destinationStation: string;
  integrityHash: string;
}

export interface HILSignal {
  timestamp: string;
  simulated: number;
  physical: number;
}

export interface LatencyMetric {
  nodeId: string;
  rtt: number; 
  jitter: number;
  frequency: number;
}

export type MaintenanceFrequency = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY';

export interface RecurringTask {
  id: string;
  assetId: string;
  description: string;
  frequency: MaintenanceFrequency;
  lastPerformed: string;
  nextDue: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'ACTIVE' | 'PAUSED';
}

export interface SystemNotification {
  id: string;
  type: 'MAINTENANCE_DUE' | 'SYSTEM_ALERT' | 'SECURITY_THREAT';
  message: string;
  timestamp: string;
  read: boolean;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
}

export interface WorkerCheckIn {
  id: string;
  workerId: string;
  assetId: string;
  timestamp: string;
  lat: number;
  lon: number;
  isValid: boolean;
  aiScore?: number;
}

export interface SentinelThreat {
  id: string;
  type: 'COORDINATED_THEFT' | 'LOCATION_SPOOF' | 'IDENTITY_CLONE' | 'ENTROPY_DRIFT';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  probability: number;
  timestamp: string;
  metadata: Record<string, any>;
}

export interface EvolutionRecord {
  iteration: number;
  fitness: number;
  loss: number;
  timestamp: string;
}

export type EntityType = 'COMPANY' | 'SUBSIDIARY' | 'JOINT_VENTURE' | 'CONTRACTOR';
export type SubjectType = 'PERSON' | 'VEHICLE' | 'EQUIPMENT';

export interface Organization {
  id: string;
  name: string;
  type: EntityType;
  parentId?: string;
  jurisdiction: string;
}

export interface Principal {
  id: string;
  orgId: string;
  name: string;
  type: SubjectType;
  attributes: Record<string, any>;
  isActive: boolean;
  clearanceLevel: number;
}

export interface AccessPolicy {
  id: string;
  subjectType: string;
  action: string;
  resourceType: string;
  conditions: string[];
}

export interface Employee extends Principal {
  position: string;
  salary: number;
  hourlyBurn: number;
  assignedAssetId?: string;
  trainings: TrainingRecord[];
  performanceScore: number;
}

export interface TrainingRecord {
  id: string;
  name: string;
  completedAt: string;
  expiryDate: string;
  status: 'VALID' | 'EXPIRED' | 'PENDING';
}

export interface BatchTransformation {
  id: string;
  yieldId: string;
  inputBatchId: string;
  outputType: string;
  outputVolume: number;
  timestamp: string;
  qualityCertified: boolean;
  blockchainHash: string;
}

export interface FinancialAccount {
  id: string;
  name: string;
  category: 'REVENUE' | 'EXPENSE' | 'LIABILITY' | 'ASSET';
  balance: number;
  currency: 'USD' | 'NGN';
}

export interface LedgerEntry {
  id: string;
  accountId: string;
  timestamp: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  description: string;
  assetId: string;
}

export interface AuditRecord {
  id: string;
  action: string;
  principalId: string;
  timestamp: string;
  integrityHash: string;
}

export interface LaborBurn {
  assetId: string;
  fteBurn: number;
  contractorBurn: number;
  totalHours: number;
}

export interface Vendor {
  id: string;
  name: string;
  status: 'ACTIVE' | 'VETTED' | 'SUSPENDED';
  vettingScore: number;
  complianceRating: number;
  category: string;
}

export interface ProcurementContract {
  id: string;
  vendorId: string;
  assetId: string;
  value: number;
  status: string;
  area: string;
}

export interface PurchaseOrder {
  id: string;
  vendorId: string;
  amount: number;
  status: string;
  date: string;
}

export interface LegalAgreement {
  id: string;
  vendorId: string;
  type: string;
  status: string;
  blockchainHash: string;
  value: number;
  signedDate: string;
}

export interface SmartContract {
  id: string;
  agreementId: string;
  logic: string;
  status: string;
  lastExecution: string;
}

export interface Dispute {
  id: string;
  agreementId: string;
  description: string;
  status: string;
  probability: number;
}

export interface DigitalTwin {
  id: string;
  type: 'ASSET' | 'FLOW';
  assetId: string;
  modelComplexity: number;
  lastSync: string;
  drift: number;
}

export interface SeismicSurvey {
  id: string;
  assetId: string;
  traces: number;
  samplingRate: number;
  date: string;
}

export interface Prospect {
  id: string;
  name: string;
  reserves: number;
  risk: number;
  cost: number;
  rank: number;
}

export interface WellPlan {
  id: string;
  assetId: string;
  status: 'DRILLING' | 'PLANNED' | 'COMPLETED' | 'ABANDONED';
  depthTarget: number;
  costEstimate: number;
  plannedStart: string;
  dependencyId?: string;
  rigId?: string;
  assignmentStartDate?: string;
  assignmentEndDate?: string;
}

export interface DrillingLog {
  id: string;
  wellId: string;
  timestamp: string;
  depth: number;
  rop: number;
}

export interface Rig {
  id: string;
  name: string;
  type: 'LAND' | 'OFFSHORE';
  dailyRate: number;
  status: 'ACTIVE' | 'AVAILABLE' | 'MAINTENANCE';
}

export interface FlowMeter {
  id: string;
  assetId: string;
  type: 'OIL' | 'GAS';
  reading: number;
  timestamp: string;
}

export interface FieldWorkflow {
  id: string;
  assetId: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  assignedToId?: string;
}

export type TransportMode = 'TRUCK' | 'PIPELINE' | 'BARGE' | 'VESSEL';

export interface TransportAsset extends Asset {
  mode: TransportMode;
  capacity: number;
}

export interface CustodyEvent {
  id: string;
  scheduleId: string;
  type: 'LOAD' | 'UNLOAD';
  volume: number;
  timestamp: string;
  qualityMetrics: { api: number };
}

export interface Reconciliation {
  id: string;
  expected: number;
  actual: number;
  variance: number;
  isAnomalous: boolean;
  attribution: Record<string, number>;
}

export interface StorageTank {
  id: string;
  assetId: string;
  capacity: number;
  currentLevel: number;
  status: 'ACTIVE' | 'MAINTENANCE';
}

export interface TransportSchedule {
  id: string;
  tankId: string;
  startTime: string;
  endTime: string;
}

export interface ThroughputRecord {
  timestamp: string;
  inflow: number;
  outflow: number;
}

export interface TradeOrder {
  id: string;
  product: string;
  volume: number;
  price: number;
  side: 'BUY' | 'SELL';
  status: 'PENDING' | 'EXECUTED' | 'CANCELLED';
}

export interface OfftakeSchedule {
  id: string;
  contractId: string;
  scheduledDate: string;
  volume: number;
  status: 'SCHEDULED' | 'IN_TRANSIT' | 'DELIVERED';
  buyer: string;
}

export interface DemandForecast {
  period: string;
  forecasted: number;
  actual?: number;
}

export interface ESGMetric {
  subject: string;
  A: number;
  full: number;
}

export type ProductType = 'GASOLINE' | 'DIESEL' | 'JET_FUEL' | 'LPG' | 'CRUDE';

export interface ProcessInstance {
  id: string;
  processType: string;
  startDate: string;
  status: 'RUNNING' | 'GATED' | 'COMPLETED';
  adherenceScore: number;
  steps: Array<{ name: string; completed: boolean; timestamp?: string }>;
}

export interface FraudEvent {
  id: string;
  type: string;
  description: string;
  lat: number;
  lon: number;
  probability: number;
  evidenceHash: string;
}

export interface OptimizationRecommendation {
  id: string;
  module: string;
  description: string;
  priority: number;
  impact: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'PENDING' | 'APPROVED' | 'DISMISSED';
}

export interface SensorNode {
  id: string;
  assetId: string;
  type: string;
  protocol: 'MQTT' | 'GRPC' | 'AMQP' | 'HTTP';
  lastValue: number;
  status: 'ONLINE' | 'OFFLINE';
}

export interface APIGatewayStatus {
  endpoint: string;
  latency: number;
  requestCount: number;
  errorRate: number;
}

export interface CustomDashboardConfig {
  id: string;
  layout: any;
}

export interface CountryDAG {
  id: string;
  country: string;
  tasks: string[];
  lastRun: string;
}

export interface OperatorPlugin {
  id: string;
  name: string;
  type: 'ANALYTIC' | 'UI_WIDGET' | 'GATEWAY';
  status: 'LOADED' | 'PENDING';
}

export interface AssetTrackBlock {
  id: string;
  assetId: string;
  previousHash: string;
  currentHash: string;
  state: string;
  timestamp: string;
  verified: boolean;
}

export interface TrackingIncentive {
  id: string;
  amount: number;
}
