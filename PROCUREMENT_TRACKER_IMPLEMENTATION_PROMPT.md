# Government Procurement Data Extraction Framework - Implementation Prompt

## Overview

This document provides a comprehensive prompt for duplicating a multi-platform government contracting data extraction system. The framework enables searching, extracting, and reporting on procurement data from multiple government contracting platforms including federal, state, and local sources.

---

## Project Architecture

### Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Backend/Database**: Firebase (Firestore, Auth, Analytics)
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Charts**: Recharts
- **Forms**: React Hook Form
- **Data Fetching**: React Query

### Project Structure

```
src/
├── components/
│   ├── dashboard/          # Dashboard components (stats, charts)
│   ├── layout/             # Header, Sidebar, Layout wrapper
│   ├── search/             # Search forms and results display
│   ├── platforms/          # Platform management components
│   ├── automation/         # Automation and scheduling components
│   ├── testing/            # API testing components
│   └── common/             # Shared UI components
├── firebase/
│   └── config.ts           # Firebase configuration
├── pages/
│   ├── SearchPage.tsx      # Main search interface
│   ├── DashboardPage.tsx   # Analytics dashboard
│   ├── PlatformManagementPage.tsx  # Platform configuration
│   └── TestPage.tsx        # API testing dashboard
├── services/
│   ├── samGovService.ts    # SAM.gov API integration
│   ├── samEntityService.ts # SAM.gov Entity API
│   ├── dcContractsService.ts   # DC Contracts integration
│   ├── emmaService.ts      # Emma (MSRB) integration
│   ├── bonfireService.ts   # Bonfire platforms integration
│   ├── bidNetService.ts    # BidNet Direct integration
│   ├── montgomeryCountyService.ts  # Montgomery County integration
│   ├── fpdsService.ts      # FPDS.gov integration (NEW)
│   ├── multiPlatformService.ts # Aggregation service
│   ├── platformAuthService.ts  # Authentication management
│   ├── procurementService.ts   # Core procurement logic
│   └── automationService.ts    # Scheduled tasks
├── types/
│   ├── index.ts            # Core type definitions
│   └── platforms.ts        # Platform-specific types
├── App.tsx                 # Main application router
├── index.css               # Global styles
└── index.tsx               # Application entry point
```

---

## Core Type Definitions

### Solicitation Interface

```typescript
export interface Solicitation {
  id: string;
  title: string;
  description: string;
  agency: string;
  office: string;
  postedDate: string;
  responseDate: string;
  setAsideCode?: string;
  naicsCode: string;
  naicsDescription: string;
  classificationCode: string;
  active: boolean;
  award?: {
    date: string;
    amount: number;
    awardee: string;
  };
  pointOfContact?: {
    name: string;
    email: string;
    phone: string;
  };
  attachments?: Array<{
    name: string;
    url: string;
    type: string;
  }>;
  source: 'sam.gov' | 'dc.gov' | 'emma' | 'bonfire' | 'bidnet' | 'montgomery' | 'fpds';
  url: string;
}
```

### Search Filters Interface

```typescript
export interface SearchFilters {
  // Basic search
  keyword?: string;
  agency?: string;
  office?: string;
  
  // SAM.gov specific
  solNumber?: string;
  noticeId?: string;
  opportunityType?: string;
  
  // Common filters
  naicsCode?: string;
  postedAfter?: string;
  postedBefore?: string;
  responseAfter?: string;
  responseBefore?: string;
  postedFrom?: string;
  postedTo?: string;
  
  // Status filters
  active?: boolean;
  activeOnly?: boolean;
  
  // Set-aside filters
  setAside?: string;
  setAsideCode?: string;
  
  // Source filtering
  source?: string;
  
  // Pagination
  page?: number;
  limit?: number;
}
```

### Platform Configuration Interface

```typescript
export interface ProcurementPlatform {
  id: string;
  name: string;
  description: string;
  baseUrl: string;
  loginUrl: string;
  searchUrl?: string;
  requiresAuth: boolean;
  authType: 'credentials' | 'api_key' | 'oauth' | 'session';
  icon: string;
  color: string;
  categories: string[];
}

export interface PlatformCredentials {
  id?: string;
  platformId: string;
  username?: string;
  password?: string;
  apiKey?: string;
  sessionToken?: string;
  isActive: boolean;
  lastLogin?: string;
  expiresAt?: string;
}

export interface PlatformSolicitation extends Omit<Solicitation, 'classificationCode'> {
  platformId: string;
  platformName: string;
  submissionUrl: string;
  loginRequired: boolean;
  externalId: string;
  bidDeadline?: string;
  estimatedValue?: string;
  classificationCode?: string;
  contactInfo?: {
    name: string;
    email: string;
    phone?: string;
  };
}
```

---

## Platform Integrations

### 1. SAM.gov (Federal Opportunities)

**API Endpoint**: `https://api.sam.gov/opportunities/v2/search`

**Authentication**: API Key (Header: `X-Api-Key`)

**Key Features**:
- Federal contract opportunities
- Entity registration data
- NAICS code filtering
- Set-aside program filtering

**Environment Variable**: `REACT_APP_SAM_GOV_API_KEY`

**Service Pattern**:
```typescript
export class SamGovService {
  private static instance: SamGovService;
  private apiKey: string;
  
  public static getInstance(): SamGovService {
    if (!SamGovService.instance) {
      SamGovService.instance = new SamGovService();
    }
    return SamGovService.instance;
  }

  async searchSolicitations(filters: SearchFilters, page: number = 1, limit: number = 50): Promise<{
    solicitations: Solicitation[];
    totalCount: number;
  }> {
    // Implementation
  }

  private buildSearchParams(filters: SearchFilters, page: number, limit: number): Record<string, any> {
    // Build API parameters
  }

  private transformOpportunityData(opportunities: any[]): Solicitation[] {
    // Transform API response to standard format
  }
}
```

### 2. FPDS.gov (Federal Procurement Data System) - NEW

**API Endpoint**: `https://www.fpds.gov/ezsearch/FEEDS/ATOM`

**Authentication**: None required for public feed (DoD/FAADC requires authentication)

**Data Format**: Atom 1.0 XML Feed

**Key Features**:
- Historical contract award data
- Vendor information
- Contract modifications
- Dollar values and obligations
- NAICS and PSC codes
- Set-aside information
- Place of performance

**URL Construction**:
```
Atom_URL = BASE_URL + "?FEEDNAME=PUBLIC&q=" + search_criteria
```

**Search Parameters**:
- `LAST_MOD_DATE`: Filter by last modified date
- `VENDOR_NAME`: Search by vendor name
- `CONTRACTING_AGENCY_NAME`: Filter by agency
- `PRINCIPAL_NAICS_CODE`: Filter by NAICS
- `PSC_CODE`: Product/Service Code
- `SIGNED_DATE`: Contract signing date range
- `OBLIGATED_AMOUNT`: Dollar amount range

**Service Pattern**:
```typescript
export class FpdsService {
  private static instance: FpdsService;
  private readonly baseUrl = 'https://www.fpds.gov/ezsearch/FEEDS/ATOM';
  
  public static getInstance(): FpdsService {
    if (!FpdsService.instance) {
      FpdsService.instance = new FpdsService();
    }
    return FpdsService.instance;
  }

  async searchContracts(filters: SearchFilters): Promise<FpdsContract[]> {
    const url = this.buildSearchUrl(filters);
    const response = await axios.get(url);
    return this.parseAtomFeed(response.data);
  }

  private buildSearchUrl(filters: SearchFilters): string {
    let query = '';
    if (filters.keyword) query += `KEYWORD:"${filters.keyword}" `;
    if (filters.agency) query += `CONTRACTING_AGENCY_NAME:"${filters.agency}" `;
    if (filters.naicsCode) query += `PRINCIPAL_NAICS_CODE:"${filters.naicsCode}" `;
    if (filters.postedAfter) query += `SIGNED_DATE:[${filters.postedAfter},] `;
    
    return `${this.baseUrl}?FEEDNAME=PUBLIC&q=${encodeURIComponent(query.trim())}`;
  }

  private parseAtomFeed(xmlData: string): FpdsContract[] {
    // Parse Atom XML and extract contract data
  }
}
```

**FPDS Contract Data Structure**:
```typescript
export interface FpdsContract {
  // Award Identification
  piid: string;                    // Procurement Instrument Identifier
  agencyId: string;
  modNumber: string;
  transactionNumber: string;
  
  // Contract Details
  contractActionType: string;
  typeOfContractPricing: string;
  descriptionOfContractRequirement: string;
  solicitationId?: string;
  
  // Dates
  signedDate: string;
  effectiveDate: string;
  currentCompletionDate: string;
  ultimateCompletionDate: string;
  lastModifiedDate: string;
  
  // Dollar Values
  obligatedAmount: number;
  baseAndExercisedOptionsValue: number;
  baseAndAllOptionsValue: number;
  
  // Agency Information
  contractingOfficeAgencyId: string;
  contractingOfficeAgencyName: string;
  contractingOfficeId: string;
  contractingOfficeName: string;
  fundingAgencyId?: string;
  fundingAgencyName?: string;
  
  // Vendor Information
  vendorName: string;
  vendorUEI?: string;
  vendorAddress: {
    streetAddress: string;
    city: string;
    state: string;
    zipCode: string;
    countryCode: string;
    congressionalDistrict?: string;
  };
  vendorBusinessTypes: string[];
  
  // Classification
  principalNaicsCode: string;
  principalNaicsDescription?: string;
  productOrServiceCode: string;
  productOrServiceDescription?: string;
  
  // Competition
  extentCompeted: string;
  typeOfSetAside?: string;
  numberOfOffersReceived?: number;
  
  // Place of Performance
  placeOfPerformance: {
    city?: string;
    state?: string;
    countryCode: string;
    congressionalDistrict?: string;
  };
  
  // Source tracking
  source: 'fpds';
  url: string;
}
```

### 3. Emma (Municipal Securities)

**Base URL**: `https://emma.msrb.org`

**Authentication**: Username/Password with session tokens

**Key Features**:
- Municipal bond opportunities
- Public finance RFPs
- Bond underwriting services

### 4. Bonfire Platforms

**Platforms**:
- CCSD: `https://ccsd.bonfirehub.com`
- MD Courts: `https://mdcourts.bonfirehub.com`

**Authentication**: Username/Password with session tokens

**Key Features**:
- Education sector procurement
- Judicial system contracts
- Local government opportunities

### 5. BidNet Direct

**Base URL**: `https://www.bidnetdirect.com`

**Authentication**: None required for basic access

**Key Features**:
- Multi-agency marketplace
- State and local opportunities
- Category-based searching

### 6. DC Contracts

**API Endpoint**: `https://contracts.ocp.dc.gov/api/solicitations`

**Authentication**: None required (public API)

**Key Features**:
- Washington DC government contracts
- Real-time solicitation data

### 7. Montgomery County MD

**Base URL**: `https://www.montgomerycountymd.gov`
**CVRS System**: `https://azex32.montgomerycountymd.gov/cvrs`

**Authentication**: Username/Password for CVRS

**Key Features**:
- County-level procurement
- Vendor registration system

---

## Multi-Platform Aggregation Service

```typescript
export class MultiPlatformService {
  private static instance: MultiPlatformService;
  private authService: PlatformAuthService;
  
  async searchAllPlatforms(
    userId: string,
    filters: SearchFilters,
    platforms: string[] = ['sam-gov', 'fpds', 'emma', 'ccsd-bonfire', 'md-courts-bonfire', 'bidnet-direct', 'montgomery-county', 'dc-contracts']
  ): Promise<PlatformSolicitation[]> {
    const searchPromises = platforms.map(platformId => 
      this.searchPlatform(userId, platformId, filters)
    );

    const results = await Promise.allSettled(searchPromises);
    const allSolicitations: PlatformSolicitation[] = [];

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        allSolicitations.push(...result.value);
      } else {
        console.error(`Failed to search ${platforms[index]}:`, result.reason);
      }
    });

    return this.removeDuplicates(allSolicitations);
  }

  private removeDuplicates(solicitations: PlatformSolicitation[]): PlatformSolicitation[] {
    const seen = new Set<string>();
    return solicitations.filter((solicitation) => {
      const key = `${solicitation.title.toLowerCase()}-${solicitation.agency.toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}
```

---

## Authentication Service

```typescript
export class PlatformAuthService {
  private static instance: PlatformAuthService;
  
  // Store credentials securely (Firebase/localStorage with encryption)
  async saveCredentials(userId: string, platformId: string, credentials: PlatformCredentials): Promise<void>;
  
  // Retrieve stored credentials
  async getCredentials(userId: string, platformId: string): Promise<PlatformCredentials | null>;
  
  // Test platform connection
  async testConnection(platformId: string, credentials: PlatformCredentials): Promise<boolean>;
  
  // Get platform configuration
  getPlatform(platformId: string): ProcurementPlatform | undefined;
}
```

---

## Environment Configuration

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id

# API Keys
REACT_APP_SAM_GOV_API_KEY=your_sam_gov_api_key

# Optional: FPDS Authenticated Feed (for DoD/FAADC data)
REACT_APP_FPDS_USERNAME=your_fpds_username
REACT_APP_FPDS_PASSWORD=your_fpds_password
```

---

## Key Implementation Patterns

### 1. Singleton Service Pattern

All services use the singleton pattern for consistent state management:

```typescript
export class ServiceName {
  private static instance: ServiceName;
  
  public static getInstance(): ServiceName {
    if (!ServiceName.instance) {
      ServiceName.instance = new ServiceName();
    }
    return ServiceName.instance;
  }
}
```

### 2. Data Transformation Pattern

Each platform service transforms its native data format to the standard `Solicitation` or `PlatformSolicitation` interface:

```typescript
private transformData(rawData: any[]): Solicitation[] {
  return rawData.map((item: any) => ({
    id: item.nativeId || generateId(),
    title: item.nativeTitle || 'No Title',
    description: item.nativeDescription || '',
    agency: item.nativeAgency || 'Unknown',
    // ... map all fields
    source: 'platform-name' as const,
    url: item.nativeUrl || generateUrl(item.id),
  }));
}
```

### 3. Error Handling with Fallback

Services implement graceful degradation with mock data fallback:

```typescript
async searchSolicitations(filters: SearchFilters): Promise<Solicitation[]> {
  try {
    const response = await axios.get(API_URL, { params });
    return this.transformData(response.data);
  } catch (error) {
    console.error('API error:', error);
    // Return mock data for demonstration/development
    return this.getMockData(filters);
  }
}
```

### 4. Parallel Platform Searching

Use `Promise.allSettled` for resilient multi-platform searches:

```typescript
const results = await Promise.allSettled(
  platforms.map(p => this.searchPlatform(p, filters))
);

results.forEach((result, index) => {
  if (result.status === 'fulfilled') {
    allResults.push(...result.value);
  } else {
    console.error(`Platform ${platforms[index]} failed:`, result.reason);
  }
});
```

---

## UI Components

### Dashboard Components
- **StatsCard**: Display key metrics (total solicitations, active count, etc.)
- **RecentSolicitations**: List of recent opportunities
- **ChartComponents**: Visualizations using Recharts

### Search Components
- **SearchForm**: Advanced filter form with preset searches
- **SearchResults**: Paginated results with sorting
- **SolicitationCard**: Individual opportunity display

### Platform Management
- **PlatformStatusCard**: Connection status indicators
- **CredentialManagement**: Secure credential input/storage
- **PlatformConfigForm**: Add new platform configurations

---

## Reporting Features

### Export Formats
- JSON export for data integration
- CSV export for spreadsheet analysis
- PDF reports for documentation

### Analytics
- Solicitation trends over time
- Agency distribution charts
- NAICS code analysis
- Set-aside program statistics

---

## Implementation Checklist

1. [ ] Set up React project with TypeScript
2. [ ] Configure Tailwind CSS
3. [ ] Set up Firebase project and configuration
4. [ ] Implement core type definitions
5. [ ] Create base service classes
6. [ ] Implement SAM.gov service
7. [ ] Implement FPDS.gov service
8. [ ] Implement additional platform services
9. [ ] Create multi-platform aggregation service
10. [ ] Build authentication/credential management
11. [ ] Create dashboard components
12. [ ] Build search interface
13. [ ] Implement platform management UI
14. [ ] Add export/reporting features
15. [ ] Configure routing
16. [ ] Add error handling and loading states
17. [ ] Implement caching for performance
18. [ ] Add automated testing
19. [ ] Deploy to production

---

## Notes

- All API keys and credentials should be stored securely
- Implement rate limiting for API calls
- Cache responses to reduce API load
- Use environment variables for all configuration
- Follow accessibility best practices (WCAG 2.1)
- Implement responsive design for mobile access
- Consider implementing a backend proxy for CORS issues
- FPDS Atom feeds are refreshed daily after 9:00 AM Eastern time
