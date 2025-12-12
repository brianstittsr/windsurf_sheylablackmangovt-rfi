# FPDS.gov Integration Guide

## Overview

The Federal Procurement Data System - Next Generation (FPDS-NG) is the central repository of information on federal contracting. This guide covers the integration of FPDS data into the procurement tracker application.

## Data Access Methods

### 1. Public Atom Feed (Implemented)

The primary method for accessing FPDS data is through the public Atom feed.

**Base URL**: `https://www.fpds.gov/ezsearch/FEEDS/ATOM`

**Feed Types**:
- `FEEDNAME=PUBLIC` - Public contract data
- `FEEDNAME=DELETED` - Deleted contract records

**No authentication required** for public feed access.

### 2. Authenticated Feeds (Optional)

For DoD and FAADC data, authentication is required:
- Request access at [www.fsd.gov](https://www.fsd.gov)
- Use authenticated endpoints for sensitive data

## Search Parameters

### Common Search Criteria

| Parameter | Description | Example |
|-----------|-------------|---------|
| `KEYWORD` | Full-text search | `KEYWORD:"cloud computing"` |
| `CONTRACTING_AGENCY_NAME` | Agency name | `CONTRACTING_AGENCY_NAME:"Department of Defense"` |
| `VENDOR_NAME` | Contractor name | `VENDOR_NAME:"Lockheed Martin"` |
| `PRINCIPAL_NAICS_CODE` | NAICS code | `PRINCIPAL_NAICS_CODE:"541512"` |
| `PSC_CODE` | Product/Service Code | `PSC_CODE:"D302"` |
| `SIGNED_DATE` | Contract signing date | `SIGNED_DATE:[2024-01-01,2024-12-31]` |
| `LAST_MOD_DATE` | Last modification date | `LAST_MOD_DATE:[2024-01-01,]` |
| `OBLIGATED_AMOUNT` | Dollar amount range | `OBLIGATED_AMOUNT:[1000000,5000000]` |
| `TYPE_OF_SET_ASIDE` | Set-aside type | `TYPE_OF_SET_ASIDE:"SBA"` |
| `PIID` | Procurement Instrument ID | `PIID:"GS-35F-0001Y"` |
| `STATE` | Place of performance state | `STATE:"VA"` |

### URL Construction

```
Atom_URL = BASE_URL + "?FEEDNAME=PUBLIC&q=" + URL_ENCODED_QUERY
```

**Example**:
```
https://www.fpds.gov/ezsearch/FEEDS/ATOM?FEEDNAME=PUBLIC&q=KEYWORD%3A%22information%20technology%22%20PRINCIPAL_NAICS_CODE%3A%22541512%22
```

## Data Structure

### Atom Feed Format

The feed follows the Atom 1.0 specification (RFC4287):

```xml
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>FPDS search results</title>
  <link rel="first" href="..."/>
  <link rel="next" href="..."/>
  <entry>
    <title>Contract Description</title>
    <link rel="alternate" href="..."/>
    <modified>2024-01-15 10:30:00</modified>
    <content type="application/xml">
      <award xmlns="http://www.fpdsng.com/FPDS">
        <!-- Contract data -->
      </award>
    </content>
  </entry>
</feed>
```

### Key Data Elements

#### Award Identification
- `PIID` - Procurement Instrument Identifier
- `agencyID` - Contracting agency code
- `modNumber` - Modification number
- `transactionNumber` - Transaction number

#### Dollar Values
- `obligatedAmount` - Current obligation
- `baseAndExercisedOptionsValue` - Base + exercised options
- `baseAndAllOptionsValue` - Total potential value

#### Dates
- `signedDate` - Contract signing date
- `effectiveDate` - Contract effective date
- `currentCompletionDate` - Current completion date
- `ultimateCompletionDate` - Ultimate completion date

#### Vendor Information
- `vendorName` - Contractor name
- `vendorLocation` - Address information
- `vendorSocioEconomicIndicators` - Business type flags
- `vendorCertifications` - SBA certifications

#### Classification
- `principalNAICSCode` - Primary NAICS code
- `productOrServiceCode` - PSC code
- `typeOfSetAside` - Set-aside designation

## Service Implementation

### FpdsService Class

Located at: `src/services/fpdsService.ts`

**Key Methods**:

```typescript
// Search contracts
async searchContracts(filters: SearchFilters): Promise<FpdsContract[]>

// Search and return as PlatformSolicitation
async searchSolicitations(filters: SearchFilters, credentials?: PlatformCredentials): Promise<PlatformSolicitation[]>

// Get contract by PIID
async getContractDetails(piid: string): Promise<FpdsContract | null>

// Get deleted contracts for sync
async getDeletedContracts(sinceDate?: string): Promise<string[]>
```

### Integration with Multi-Platform Service

FPDS is integrated into the `MultiPlatformService` for unified searching:

```typescript
const results = await multiPlatformService.searchAllPlatforms(
  userId,
  filters,
  ['sam-gov', 'fpds', 'dc-contracts'] // Include FPDS
);
```

## Rate Limiting and Best Practices

1. **Limit Results**: Maximum 10 records per request thread
2. **Parallel Requests**: Up to 10 threads allowed (100 records total)
3. **Timing**: Best to schedule downloads after 9:00 AM Eastern
4. **Daily Refresh**: Atom feeds are refreshed daily by 9:00 PM Eastern

## Data Refresh Strategy

For incremental updates:

```typescript
// Get contracts modified since last sync
const url = buildSearchUrl({
  postedFrom: lastSyncDate // Uses LAST_MOD_DATE filter
});
```

## Error Handling

The service includes fallback to mock data for development/demonstration:

```typescript
try {
  const response = await axios.get(url);
  return this.parseAtomFeed(response.data);
} catch (error) {
  console.error('FPDS search error:', error);
  return this.getMockFpdsContracts(filters);
}
```

## CORS Considerations

FPDS Atom feeds may have CORS restrictions. Solutions:

1. **Backend Proxy**: Route requests through your server
2. **CORS Proxy**: Use a CORS proxy service (development only)
3. **Server-Side Fetching**: Fetch data server-side and cache

## Related Resources

- [FPDS-NG Home](https://www.fpds.gov)
- [Atom Feed Specifications](https://www.fpds.gov/wiki/index.php/Atom_Feed_Specifications)
- [Public Atom Feed Usage](https://www.fpds.gov/wiki/index.php/Public_Atom_Feed_Usage)
- [FPDS Data Dictionary](https://www.fpds.gov/downloads/FPDS-Specifications-WebServices_Integration_Specifications_V1.5.pdf)
