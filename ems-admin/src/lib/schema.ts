import { Timestamp } from "firebase/firestore";

// ============================================
// USER MANAGEMENT
// ============================================

export interface UserDoc {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  role: "admin" | "user" | "guest";
  status: "active" | "inactive" | "pending";
  notes?: string;
  avatarUrl?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// EVENT MANAGEMENT
// ============================================

export interface EventDoc {
  id: string;
  name: string;
  description?: string;
  startDate: Timestamp;
  endDate: Timestamp;
  location?: string;
  venue?: string;
  capacity: number;
  registeredCount: number;
  status: "draft" | "published" | "active" | "completed" | "cancelled";
  eventType: "conference" | "workshop" | "webinar" | "matchmaking" | "other";
  organizationId?: string;
  tags?: string[];
  createdBy: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface RegistrationDoc {
  id: string;
  userId: string;
  eventId: string;
  status: "pending" | "confirmed" | "cancelled" | "attended";
  registeredAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// ORGANIZATIONS
// ============================================

export interface OrganizationDoc {
  id: string;
  name: string;
  description?: string;
  type: "federal" | "state" | "local" | "private" | "nonprofit";
  website?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  contactEmail?: string;
  contactPhone?: string;
  logoUrl?: string;
  status: "active" | "inactive";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// GOVERNMENT CONTRACTS / SOLICITATIONS
// ============================================

// Solicitation Types
export type SolicitationType = 
  | "RFI"      // Request for Information
  | "RFP"      // Request for Proposal
  | "RFQ"      // Request for Quote
  | "IFB"      // Invitation for Bid
  | "SOW"      // Statement of Work
  | "BOA"      // Basic Ordering Agreement
  | "BPA"      // Blanket Purchase Agreement
  | "IDIQ"     // Indefinite Delivery/Indefinite Quantity
  | "GSA"      // GSA Schedule
  | "SBIR"     // Small Business Innovation Research
  | "STTR"     // Small Business Technology Transfer
  | "Grant"    // Grant Opportunity
  | "Other";   // Other/Unknown

export const SOLICITATION_TYPES: { value: SolicitationType; label: string; description: string }[] = [
  { value: "RFI", label: "RFI", description: "Request for Information - Gathering market research" },
  { value: "RFP", label: "RFP", description: "Request for Proposal - Competitive procurement" },
  { value: "RFQ", label: "RFQ", description: "Request for Quote - Price quotes for specific items" },
  { value: "IFB", label: "IFB", description: "Invitation for Bid - Sealed bid procurement" },
  { value: "SOW", label: "SOW", description: "Statement of Work - Task-based contract" },
  { value: "BOA", label: "BOA", description: "Basic Ordering Agreement" },
  { value: "BPA", label: "BPA", description: "Blanket Purchase Agreement" },
  { value: "IDIQ", label: "IDIQ", description: "Indefinite Delivery/Indefinite Quantity" },
  { value: "GSA", label: "GSA Schedule", description: "GSA Schedule Contract" },
  { value: "SBIR", label: "SBIR", description: "Small Business Innovation Research" },
  { value: "STTR", label: "STTR", description: "Small Business Technology Transfer" },
  { value: "Grant", label: "Grant", description: "Grant Opportunity" },
  { value: "Other", label: "Other", description: "Other solicitation type" },
];

// Fit Rating (1-5 stars or percentage)
export type FitRating = 1 | 2 | 3 | 4 | 5;

// Extracted Requirements from solicitation
export interface ExtractedRequirements {
  // Technical Requirements
  technicalRequirements: string[];
  certifications: string[];
  clearanceLevel?: string;
  experienceYears?: number;
  pastPerformanceRequired?: boolean;
  
  // Business Requirements
  businessSize?: "small" | "large" | "any";
  setAsideRequirements?: string[];
  jointVentureAllowed?: boolean;
  subcontractingPlan?: boolean;
  
  // Compliance Items
  mandatoryRequirements: string[];
  desiredRequirements: string[];
  evaluationCriteria: Array<{
    criterion: string;
    weight?: number;
    description?: string;
  }>;
  
  // Key Dates
  questionsDeadline?: Timestamp;
  proposalDeadline: Timestamp;
  anticipatedAward?: Timestamp;
  periodOfPerformance?: string;
  
  // Deliverables
  deliverables: string[];
  milestones?: Array<{
    name: string;
    description?: string;
    dueDate?: string;
  }>;
}

// ITMC Capability Match Analysis
export interface CapabilityMatch {
  capability: string;
  required: boolean;
  itmcHas: boolean;
  strength: "strong" | "moderate" | "weak" | "none";
  notes?: string;
  evidence?: string; // Past performance or documentation reference
}

// Fit Analysis for a solicitation
export interface FitAnalysis {
  overallRating: FitRating;
  overallScore: number; // 0-100 percentage
  
  // Category Scores
  technicalFit: number;
  businessFit: number;
  complianceFit: number;
  competitiveFit: number;
  
  // Detailed Analysis
  capabilityMatches: CapabilityMatch[];
  
  // Strengths & Weaknesses
  strengths: string[];
  weaknesses: string[];
  gaps: string[];
  
  // Recommendations
  goNoGoRecommendation: "go" | "no-go" | "conditional";
  recommendations: string[];
  riskFactors: string[];
  
  // Competitive Analysis
  estimatedCompetitors?: number;
  competitiveAdvantages?: string[];
  competitiveDisadvantages?: string[];
  
  // Resource Estimate
  estimatedBidCost?: string;
  estimatedLOE?: string; // Level of Effort
  keyPersonnelNeeded?: string[];
  
  analyzedBy?: string;
  analyzedAt?: Timestamp;
}

// Notes and Comments
export interface SolicitationNote {
  id: string;
  content: string;
  category: "general" | "technical" | "pricing" | "compliance" | "strategy";
  createdBy: string;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
}

// Document/Attachment with analysis
export interface SolicitationDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  size?: number;
  uploadedAt: Timestamp;
  extractedText?: string;
  analyzed: boolean;
  analysisResults?: Record<string, unknown>;
}

// Team Assignment
export interface TeamAssignment {
  userId: string;
  role: "capture-manager" | "proposal-manager" | "technical-lead" | "pricing" | "contracts" | "reviewer";
  assignedAt: Timestamp;
  assignedBy: string;
}

export interface SolicitationDoc {
  id: string;
  externalId: string; // ID from source platform
  title: string;
  description?: string;
  solicitationType: SolicitationType;
  agency: string;
  office?: string;
  postedDate: Timestamp;
  responseDate: Timestamp;
  naicsCode?: string;
  naicsDescription?: string;
  pscCode?: string;
  setAsideCode?: string;
  setAsideDescription?: string;
  estimatedValue?: string;
  placeOfPerformance?: {
    city?: string;
    state?: string;
    country?: string;
  };
  pointOfContact?: {
    name: string;
    email?: string;
    phone?: string;
  };
  
  // Documents & Attachments
  documents: SolicitationDocument[];
  
  // Extracted & Analyzed Data
  extractedRequirements?: ExtractedRequirements;
  fitAnalysis?: FitAnalysis;
  
  // Fit Rating (quick reference)
  fitRating?: FitRating;
  fitScore?: number; // 0-100
  
  // Notes & Collaboration
  notes?: SolicitationNote[];
  teamAssignments?: TeamAssignment[];
  
  // Workflow Status
  reviewStatus: "new" | "reviewing" | "analyzed" | "pursuing" | "not-pursuing" | "submitted" | "won" | "lost";
  
  // Source Info
  source: "sam-gov" | "fpds" | "dc-contracts" | "bidnet" | "bonfire" | "emma" | "montgomery";
  sourceUrl: string;
  status: "active" | "closed" | "awarded" | "cancelled";
  
  // Tracking
  isTracked: boolean;
  trackedBy?: string[];
  
  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastAnalyzedAt?: Timestamp;
}

// ITMC Company Profile (for matching)
export interface CompanyProfile {
  id: string;
  name: string;
  
  // Certifications
  certifications: string[];
  clearanceLevels: string[];
  
  // Capabilities
  coreCapabilities: string[];
  naicsCodes: string[];
  pscCodes: string[];
  
  // Past Performance
  pastPerformance: Array<{
    contractName: string;
    agency: string;
    value: string;
    period: string;
    description: string;
    relevantTo: string[]; // NAICS or capability areas
  }>;
  
  // Team
  keyPersonnel: Array<{
    name: string;
    role: string;
    clearance?: string;
    certifications?: string[];
    yearsExperience: number;
  }>;
  
  // Business Info
  businessSize: "small" | "large";
  setAsideEligibility: string[];
  
  updatedAt: Timestamp;
}

// ============================================
// FPDS CONTRACTS (Federal Procurement Data)
// ============================================

export interface FpdsContractDoc {
  id: string;
  piid: string; // Procurement Instrument Identifier
  agencyId: string;
  modNumber?: string;
  transactionNumber?: string;
  
  // Contract Details
  contractActionType?: string;
  typeOfContractPricing?: string;
  description: string;
  solicitationId?: string;
  
  // Dates
  signedDate: Timestamp;
  effectiveDate?: Timestamp;
  currentCompletionDate?: Timestamp;
  ultimateCompletionDate?: Timestamp;
  lastModifiedDate: Timestamp;
  
  // Dollar Values
  obligatedAmount: number;
  baseAndExercisedOptionsValue?: number;
  baseAndAllOptionsValue?: number;
  
  // Agency Information
  contractingAgencyId: string;
  contractingAgencyName: string;
  contractingOfficeId?: string;
  contractingOfficeName?: string;
  fundingAgencyId?: string;
  fundingAgencyName?: string;
  
  // Vendor Information
  vendorName: string;
  vendorUEI?: string;
  vendorAddress?: {
    street?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    congressionalDistrict?: string;
  };
  vendorBusinessTypes?: string[];
  
  // Classification
  principalNaicsCode?: string;
  principalNaicsDescription?: string;
  productOrServiceCode?: string;
  productOrServiceDescription?: string;
  
  // Competition
  extentCompeted?: string;
  typeOfSetAside?: string;
  numberOfOffersReceived?: number;
  
  // Place of Performance
  placeOfPerformance?: {
    city?: string;
    state?: string;
    country: string;
    congressionalDistrict?: string;
  };
  
  // Tracking
  isTracked: boolean;
  trackedBy?: string[];
  sourceUrl: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// PLATFORM CREDENTIALS
// ============================================

export interface PlatformCredentialDoc {
  id: string;
  userId: string;
  platformId: string;
  platformName: string;
  username?: string;
  // Note: passwords should be encrypted or use OAuth
  encryptedPassword?: string;
  apiKey?: string;
  sessionToken?: string;
  isActive: boolean;
  lastLogin?: Timestamp;
  expiresAt?: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// PLATFORM CONFIGURATION
// ============================================

export interface PlatformConfigDoc {
  id: string;
  name: string;
  description: string;
  baseUrl: string;
  loginUrl?: string;
  searchUrl?: string;
  apiEndpoint?: string;
  requiresAuth: boolean;
  authType: "none" | "api_key" | "credentials" | "oauth" | "session";
  icon?: string;
  color?: string;
  categories: string[];
  isEnabled: boolean;
  rateLimit?: {
    requestsPerMinute: number;
    requestsPerDay: number;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// SAVED SEARCHES
// ============================================

export interface SavedSearchDoc {
  id: string;
  userId: string;
  name: string;
  description?: string;
  filters: {
    keyword?: string;
    agency?: string;
    naicsCode?: string;
    setAsideCode?: string;
    postedAfter?: string;
    postedBefore?: string;
    platforms?: string[];
  };
  isAlert: boolean; // Send notifications for new matches
  alertFrequency?: "daily" | "weekly" | "immediate";
  lastRun?: Timestamp;
  resultCount?: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// ============================================
// ACTIVITY LOG
// ============================================

export interface ActivityLogDoc {
  id: string;
  userId: string;
  action: "search" | "view" | "track" | "untrack" | "export" | "login" | "logout" | "create" | "update" | "delete";
  entityType: "solicitation" | "contract" | "event" | "user" | "organization" | "platform";
  entityId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Timestamp;
}

// ============================================
// APP SETTINGS
// ============================================

export interface AppSettingsDoc {
  id: string;
  key: string;
  value: unknown;
  description?: string;
  updatedBy: string;
  updatedAt: Timestamp;
}

// ============================================
// COLLECTION NAMES
// ============================================

export const COLLECTIONS = {
  // Core
  USERS: "users",
  SETTINGS: "settings",
  ACTIVITY_LOG: "activityLog",
  
  // Event Management
  EVENTS: "events",
  REGISTRATIONS: "registrations",
  ORGANIZATIONS: "organizations",
  
  // Government Contracts
  SOLICITATIONS: "solicitations",
  FPDS_CONTRACTS: "fpdsContracts",
  SAVED_SEARCHES: "savedSearches",
  
  // Platform Management
  PLATFORM_CONFIGS: "platformConfigs",
  PLATFORM_CREDENTIALS: "platformCredentials",
} as const;

// ============================================
// FORM DATA TYPES
// ============================================

export type UserFormData = Omit<UserDoc, "id" | "createdAt" | "updatedAt">;
export type EventFormData = Omit<EventDoc, "id" | "createdAt" | "updatedAt" | "registeredCount">;
export type OrganizationFormData = Omit<OrganizationDoc, "id" | "createdAt" | "updatedAt">;
export type SolicitationFormData = Omit<SolicitationDoc, "id" | "createdAt" | "updatedAt">;
export type SavedSearchFormData = Omit<SavedSearchDoc, "id" | "createdAt" | "updatedAt" | "lastRun" | "resultCount">;
