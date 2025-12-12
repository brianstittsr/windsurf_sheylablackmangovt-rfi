/**
 * Client-side seed function for ITMC Admin
 * Can be called from the admin settings page
 */

import {
  doc,
  setDoc,
  Timestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "./firebase";

// ============================================
// SEED DATA
// ============================================

const users = [
  {
    id: "user-001",
    firstName: "Sheyla",
    lastName: "Blackman",
    email: "sheyla@example.com",
    phone: "(555) 100-0001",
    company: "ITMC Solutions",
    role: "admin",
    status: "active",
    notes: "System Administrator",
  },
  {
    id: "user-002",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@example.com",
    phone: "(555) 123-4567",
    company: "Veteran Solutions LLC",
    role: "user",
    status: "active",
    notes: "SDVOSB certified",
  },
  {
    id: "user-003",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.j@example.com",
    phone: "(555) 234-5678",
    company: "VA OSDBU",
    role: "admin",
    status: "active",
    notes: "Program Manager",
  },
  {
    id: "user-004",
    firstName: "Mike",
    lastName: "Davis",
    email: "mike.davis@example.com",
    phone: "(555) 345-6789",
    company: "Davis Consulting",
    role: "user",
    status: "pending",
    notes: "New registration",
  },
  {
    id: "user-005",
    firstName: "Emily",
    lastName: "Brown",
    email: "emily.b@example.com",
    phone: "(555) 456-7890",
    company: "Brown & Associates",
    role: "user",
    status: "inactive",
    notes: "",
  },
];

const organizations = [
  {
    id: "org-001",
    name: "Department of Veterans Affairs",
    description: "Federal agency providing benefits and services to veterans",
    type: "federal",
    website: "https://www.va.gov",
    address: {
      street: "810 Vermont Avenue NW",
      city: "Washington",
      state: "DC",
      zipCode: "20420",
      country: "USA",
    },
    contactEmail: "contact@va.gov",
    status: "active",
  },
  {
    id: "org-002",
    name: "General Services Administration",
    description: "Federal agency managing government resources",
    type: "federal",
    website: "https://www.gsa.gov",
    address: {
      street: "1800 F Street NW",
      city: "Washington",
      state: "DC",
      zipCode: "20405",
      country: "USA",
    },
    contactEmail: "contact@gsa.gov",
    status: "active",
  },
  {
    id: "org-003",
    name: "DC Office of Contracting and Procurement",
    description: "District of Columbia procurement office",
    type: "local",
    website: "https://ocp.dc.gov",
    address: {
      street: "441 4th Street NW",
      city: "Washington",
      state: "DC",
      zipCode: "20001",
      country: "USA",
    },
    contactEmail: "ocp@dc.gov",
    status: "active",
  },
];

const events = [
  {
    id: "event-001",
    name: "NVSBE 2025",
    description: "National Veterans Small Business Engagement conference",
    startDate: Timestamp.fromDate(new Date("2025-01-15")),
    endDate: Timestamp.fromDate(new Date("2025-01-17")),
    location: "Washington, DC",
    venue: "Walter E. Washington Convention Center",
    capacity: 2000,
    registeredCount: 1250,
    status: "published",
    eventType: "conference",
    organizationId: "org-001",
    tags: ["veterans", "small business", "federal"],
    createdBy: "user-001",
  },
  {
    id: "event-002",
    name: "DAP Matchmaking Session",
    description: "Direct Access Program matchmaking event",
    startDate: Timestamp.fromDate(new Date("2025-01-22")),
    endDate: Timestamp.fromDate(new Date("2025-01-22")),
    location: "Virtual",
    venue: "Online",
    capacity: 100,
    registeredCount: 85,
    status: "published",
    eventType: "matchmaking",
    organizationId: "org-001",
    tags: ["matchmaking", "veterans"],
    createdBy: "user-001",
  },
  {
    id: "event-003",
    name: "Small Business Workshop",
    description: "Workshop on federal contracting basics",
    startDate: Timestamp.fromDate(new Date("2025-02-05")),
    endDate: Timestamp.fromDate(new Date("2025-02-05")),
    location: "Atlanta, GA",
    venue: "SBA Office",
    capacity: 200,
    registeredCount: 45,
    status: "draft",
    eventType: "workshop",
    organizationId: "org-002",
    tags: ["workshop", "training"],
    createdBy: "user-003",
  },
];

const platformConfigs = [
  {
    id: "sam-gov",
    name: "SAM.gov",
    description: "Federal contract opportunities and entity registration",
    baseUrl: "https://sam.gov",
    apiEndpoint: "https://api.sam.gov/opportunities/v2/search",
    requiresAuth: true,
    authType: "api_key",
    icon: "Globe",
    color: "#0071bc",
    categories: ["Federal", "Contracts", "Grants"],
    isEnabled: true,
    rateLimit: { requestsPerMinute: 10, requestsPerDay: 1000 },
  },
  {
    id: "fpds",
    name: "FPDS.gov",
    description: "Federal Procurement Data System - Contract awards",
    baseUrl: "https://www.fpds.gov",
    apiEndpoint: "https://www.fpds.gov/ezsearch/FEEDS/ATOM",
    requiresAuth: false,
    authType: "none",
    icon: "Database",
    color: "#2e8540",
    categories: ["Federal", "Awards", "Historical"],
    isEnabled: true,
    rateLimit: { requestsPerMinute: 10, requestsPerDay: 1000 },
  },
  {
    id: "dc-contracts",
    name: "DC Contracts",
    description: "Washington DC government solicitations",
    baseUrl: "https://contracts.ocp.dc.gov",
    apiEndpoint: "https://contracts.ocp.dc.gov/api/solicitations",
    requiresAuth: false,
    authType: "none",
    icon: "FileText",
    color: "#8b5cf6",
    categories: ["Local", "DC"],
    isEnabled: true,
  },
  {
    id: "emma",
    name: "Emma (MSRB)",
    description: "Municipal Securities Rulemaking Board",
    baseUrl: "https://emma.msrb.org",
    loginUrl: "https://emma.msrb.org/login",
    requiresAuth: true,
    authType: "session",
    icon: "Shield",
    color: "#f97316",
    categories: ["Municipal", "Bonds"],
    isEnabled: true,
  },
  {
    id: "bonfire-ccsd",
    name: "Bonfire - CCSD",
    description: "Clark County School District procurement",
    baseUrl: "https://ccsd.bonfirehub.com",
    loginUrl: "https://ccsd.bonfirehub.com/login",
    requiresAuth: true,
    authType: "session",
    icon: "Layers",
    color: "#ef4444",
    categories: ["Education", "Local"],
    isEnabled: true,
  },
  {
    id: "bonfire-mdcourts",
    name: "Bonfire - MD Courts",
    description: "Maryland Judiciary procurement",
    baseUrl: "https://mdcourts.bonfirehub.com",
    loginUrl: "https://mdcourts.bonfirehub.com/login",
    requiresAuth: true,
    authType: "session",
    icon: "Layers",
    color: "#ef4444",
    categories: ["Judicial", "State"],
    isEnabled: true,
  },
  {
    id: "bidnet",
    name: "BidNet Direct",
    description: "Multi-agency procurement marketplace",
    baseUrl: "https://www.bidnetdirect.com",
    requiresAuth: false,
    authType: "none",
    icon: "Users",
    color: "#14b8a6",
    categories: ["Multi-Agency", "Marketplace"],
    isEnabled: true,
  },
  {
    id: "montgomery",
    name: "Montgomery County MD",
    description: "Montgomery County CVRS system",
    baseUrl: "https://www.montgomerycountymd.gov",
    loginUrl: "https://azex32.montgomerycountymd.gov/cvrs",
    requiresAuth: true,
    authType: "session",
    icon: "FileText",
    color: "#6366f1",
    categories: ["Local", "Maryland"],
    isEnabled: true,
  },
];

const solicitations = [
  {
    id: "sol-001",
    externalId: "SOL-2024-001",
    title: "IT Infrastructure Modernization Services",
    description: "Seeking contractor for IT infrastructure modernization",
    solicitationType: "RFP",
    agency: "Department of Veterans Affairs",
    office: "Office of Information Technology",
    postedDate: Timestamp.fromDate(new Date("2024-12-01")),
    responseDate: Timestamp.fromDate(new Date("2025-01-15")),
    naicsCode: "541512",
    naicsDescription: "Computer Systems Design Services",
    setAsideCode: "SDVOSB",
    setAsideDescription: "Service-Disabled Veteran-Owned Small Business",
    estimatedValue: "$5M - $10M",
    source: "sam-gov",
    sourceUrl: "https://sam.gov/opp/example1",
    status: "active",
    isTracked: false,
  },
  {
    id: "sol-002",
    externalId: "SOL-2024-002",
    title: "Cloud Migration and Support",
    description: "Cloud migration services for federal systems",
    solicitationType: "RFP",
    agency: "General Services Administration",
    office: "Federal Acquisition Service",
    postedDate: Timestamp.fromDate(new Date("2024-12-05")),
    responseDate: Timestamp.fromDate(new Date("2025-01-20")),
    naicsCode: "541519",
    naicsDescription: "Other Computer Related Services",
    setAsideCode: "8A",
    setAsideDescription: "8(a) Business Development Program",
    estimatedValue: "$2M - $5M",
    source: "sam-gov",
    sourceUrl: "https://sam.gov/opp/example2",
    status: "active",
    isTracked: true,
    trackedBy: ["user-001"],
  },
  {
    id: "sol-003",
    externalId: "DC-2024-0045",
    title: "Website Redesign and Development",
    description: "Redesign and development of agency website",
    solicitationType: "RFQ",
    agency: "DC Government",
    office: "Office of the Chief Technology Officer",
    postedDate: Timestamp.fromDate(new Date("2024-12-08")),
    responseDate: Timestamp.fromDate(new Date("2025-01-10")),
    naicsCode: "541511",
    naicsDescription: "Custom Computer Programming Services",
    setAsideCode: "CBE",
    setAsideDescription: "Certified Business Enterprise",
    estimatedValue: "$500K - $1M",
    source: "dc-contracts",
    sourceUrl: "https://contracts.ocp.dc.gov/example",
    status: "active",
    isTracked: false,
  },
  {
    id: "sol-004",
    externalId: "RFI-2024-0089",
    title: "Market Research: AI/ML Solutions for Healthcare",
    description: "Seeking information on AI and machine learning capabilities for healthcare applications",
    solicitationType: "RFI",
    agency: "Department of Veterans Affairs",
    office: "Office of Healthcare Innovation",
    postedDate: Timestamp.fromDate(new Date("2024-12-10")),
    responseDate: Timestamp.fromDate(new Date("2025-01-05")),
    naicsCode: "541715",
    naicsDescription: "Research and Development in the Physical, Engineering, and Life Sciences",
    estimatedValue: "TBD",
    source: "sam-gov",
    sourceUrl: "https://sam.gov/opp/example4",
    status: "active",
    isTracked: false,
  },
  {
    id: "sol-005",
    externalId: "SBIR-2024-DOD-001",
    title: "SBIR Phase I: Cybersecurity Threat Detection",
    description: "Small Business Innovation Research opportunity for advanced cybersecurity solutions",
    solicitationType: "SBIR",
    agency: "Department of Defense",
    office: "Defense Advanced Research Projects Agency",
    postedDate: Timestamp.fromDate(new Date("2024-11-15")),
    responseDate: Timestamp.fromDate(new Date("2025-02-15")),
    naicsCode: "541512",
    naicsDescription: "Computer Systems Design Services",
    setAsideCode: "SB",
    setAsideDescription: "Small Business Set-Aside",
    estimatedValue: "$150K - $250K",
    source: "sam-gov",
    sourceUrl: "https://sam.gov/opp/example5",
    status: "active",
    isTracked: true,
    trackedBy: ["user-001", "user-002"],
  },
  {
    id: "sol-006",
    externalId: "IDIQ-2024-GSA-MAS",
    title: "IT Professional Services - Multiple Award Schedule",
    description: "IDIQ contract for IT professional services under GSA MAS",
    solicitationType: "IDIQ",
    agency: "General Services Administration",
    office: "Federal Acquisition Service",
    postedDate: Timestamp.fromDate(new Date("2024-10-01")),
    responseDate: Timestamp.fromDate(new Date("2025-03-31")),
    naicsCode: "541512",
    naicsDescription: "Computer Systems Design Services",
    estimatedValue: "$50M ceiling",
    source: "sam-gov",
    sourceUrl: "https://sam.gov/opp/example6",
    status: "active",
    isTracked: false,
  },
  {
    id: "sol-007",
    externalId: "GRANT-2024-ED-001",
    title: "Education Technology Innovation Grant",
    description: "Grant opportunity for innovative educational technology solutions",
    solicitationType: "Grant",
    agency: "Department of Education",
    office: "Office of Educational Technology",
    postedDate: Timestamp.fromDate(new Date("2024-12-01")),
    responseDate: Timestamp.fromDate(new Date("2025-02-28")),
    naicsCode: "611710",
    naicsDescription: "Educational Support Services",
    estimatedValue: "$500K - $2M",
    source: "sam-gov",
    sourceUrl: "https://sam.gov/opp/example7",
    status: "active",
    isTracked: false,
  },
];

const settings = [
  {
    id: "app-name",
    key: "appName",
    value: "ITMC Admin",
    description: "Application display name",
    updatedBy: "system",
  },
  {
    id: "support-email",
    key: "supportEmail",
    value: "support@itmc.example.com",
    description: "Support contact email",
    updatedBy: "system",
  },
  {
    id: "data-retention-days",
    key: "dataRetentionDays",
    value: 365,
    description: "Number of days to retain activity logs",
    updatedBy: "system",
  },
  {
    id: "enable-notifications",
    key: "enableNotifications",
    value: true,
    description: "Enable email notifications",
    updatedBy: "system",
  },
];

// ============================================
// SEED FUNCTION (Client-side)
// ============================================

export async function seedDatabase(): Promise<{
  success: boolean;
  message: string;
  counts?: Record<string, number>;
}> {
  const now = Timestamp.now();
  const batch = writeBatch(db);

  try {
    // Seed Users
    for (const user of users) {
      const ref = doc(db, "users", user.id);
      batch.set(ref, { ...user, createdAt: now, updatedAt: now });
    }

    // Seed Organizations
    for (const org of organizations) {
      const ref = doc(db, "organizations", org.id);
      batch.set(ref, { ...org, createdAt: now, updatedAt: now });
    }

    // Seed Events
    for (const event of events) {
      const ref = doc(db, "events", event.id);
      batch.set(ref, { ...event, createdAt: now, updatedAt: now });
    }

    // Seed Platform Configs
    for (const platform of platformConfigs) {
      const ref = doc(db, "platformConfigs", platform.id);
      batch.set(ref, { ...platform, createdAt: now, updatedAt: now });
    }

    // Seed Solicitations
    for (const sol of solicitations) {
      const ref = doc(db, "solicitations", sol.id);
      batch.set(ref, { ...sol, createdAt: now, updatedAt: now });
    }

    // Seed Settings
    for (const setting of settings) {
      const ref = doc(db, "settings", setting.id);
      batch.set(ref, { ...setting, updatedAt: now });
    }

    // Commit batch
    await batch.commit();

    return {
      success: true,
      message: "Database seeded successfully!",
      counts: {
        users: users.length,
        organizations: organizations.length,
        events: events.length,
        platformConfigs: platformConfigs.length,
        solicitations: solicitations.length,
        settings: settings.length,
      },
    };
  } catch (error) {
    console.error("Error seeding database:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}
