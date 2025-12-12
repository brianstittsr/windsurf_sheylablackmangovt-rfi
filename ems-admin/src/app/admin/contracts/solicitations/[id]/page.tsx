"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Star,
  ExternalLink,
  Calendar,
  Building2,
  DollarSign,
  FileText,
  Users,
  BarChart3,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Download,
  Upload,
  MessageSquare,
  Target,
  Shield,
  Briefcase,
  TrendingUp,
  AlertCircle,
  ChevronRight,
  Plus,
  Edit,
  Trash2,
  Sparkles,
} from "lucide-react";
import { RFPAnalyzerWizard } from "@/components/rfp-analyzer/RFPAnalyzerWizard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock solicitation data with full package
const mockSolicitation = {
  id: "sol-001",
  externalId: "SOL-2024-001",
  title: "IT Infrastructure Modernization Services",
  description: "The Department of Veterans Affairs seeks a qualified contractor to provide comprehensive IT infrastructure modernization services including cloud migration, network upgrades, and cybersecurity enhancements.",
  type: "RFP",
  agency: "Department of Veterans Affairs",
  office: "Office of Information Technology",
  postedDate: "2024-12-01",
  responseDate: "2025-01-15",
  naicsCode: "541512",
  naicsDescription: "Computer Systems Design Services",
  pscCode: "D302",
  setAsideCode: "SDVOSB",
  setAsideDescription: "Service-Disabled Veteran-Owned Small Business",
  estimatedValue: "$5M - $10M",
  source: "sam.gov",
  sourceUrl: "https://sam.gov/opp/example1",
  status: "active",
  reviewStatus: "analyzing",
  fitRating: 4,
  fitScore: 78,
  placeOfPerformance: {
    city: "Washington",
    state: "DC",
    country: "USA",
  },
  pointOfContact: {
    name: "John Smith",
    email: "john.smith@va.gov",
    phone: "(202) 555-0123",
  },
  // Extracted Requirements
  extractedRequirements: {
    technicalRequirements: [
      "Cloud migration experience (AWS/Azure)",
      "Network infrastructure design and implementation",
      "Cybersecurity compliance (NIST 800-53)",
      "System integration capabilities",
      "24/7 support operations",
    ],
    certifications: [
      "ISO 27001",
      "CMMI Level 3",
      "FedRAMP Authorization",
    ],
    clearanceLevel: "Secret",
    experienceYears: 5,
    pastPerformanceRequired: true,
    businessSize: "small",
    setAsideRequirements: ["SDVOSB"],
    mandatoryRequirements: [
      "Must be SDVOSB certified",
      "Minimum 5 years federal IT experience",
      "Secret clearance capability",
      "FedRAMP authorized cloud solutions",
    ],
    desiredRequirements: [
      "VA-specific experience preferred",
      "Agile/DevSecOps methodology",
      "ITIL certification",
    ],
    evaluationCriteria: [
      { criterion: "Technical Approach", weight: 40, description: "Quality and feasibility of proposed solution" },
      { criterion: "Past Performance", weight: 30, description: "Relevant contract experience" },
      { criterion: "Management Approach", weight: 15, description: "Project management and staffing" },
      { criterion: "Price", weight: 15, description: "Cost reasonableness" },
    ],
    questionsDeadline: "2024-12-20",
    proposalDeadline: "2025-01-15",
    periodOfPerformance: "5 years (1 base + 4 option years)",
    deliverables: [
      "Cloud Migration Plan",
      "Network Architecture Design",
      "Security Assessment Report",
      "Monthly Status Reports",
      "Training Documentation",
    ],
  },
  // Fit Analysis
  fitAnalysis: {
    overallRating: 4,
    overallScore: 78,
    technicalFit: 85,
    businessFit: 90,
    complianceFit: 75,
    competitiveFit: 65,
    capabilityMatches: [
      { capability: "Cloud Migration (AWS/Azure)", required: true, itmcHas: true, strength: "strong", evidence: "VA Cloud Migration Project 2023" },
      { capability: "Network Infrastructure", required: true, itmcHas: true, strength: "strong", evidence: "DoD Network Modernization" },
      { capability: "Cybersecurity (NIST 800-53)", required: true, itmcHas: true, strength: "moderate", evidence: "GSA Security Assessment" },
      { capability: "System Integration", required: true, itmcHas: true, strength: "strong", evidence: "Multiple federal integrations" },
      { capability: "24/7 Support Operations", required: true, itmcHas: true, strength: "moderate", notes: "May need to expand NOC team" },
      { capability: "ISO 27001 Certification", required: true, itmcHas: true, strength: "strong", evidence: "Certified since 2020" },
      { capability: "CMMI Level 3", required: true, itmcHas: false, strength: "none", notes: "Currently at Level 2, pursuing Level 3" },
      { capability: "FedRAMP Authorization", required: true, itmcHas: true, strength: "moderate", evidence: "FedRAMP Moderate ATO" },
      { capability: "Secret Clearance", required: true, itmcHas: true, strength: "strong", evidence: "Facility clearance active" },
    ],
    strengths: [
      "Strong VA past performance with similar scope",
      "SDVOSB certification meets set-aside requirement",
      "Experienced cloud migration team",
      "Active facility clearance",
    ],
    weaknesses: [
      "CMMI Level 3 not yet achieved",
      "Limited 24/7 NOC capacity",
    ],
    gaps: [
      "Need to partner or hire for CMMI Level 3 compliance",
      "May need to expand support team for 24/7 coverage",
    ],
    goNoGoRecommendation: "go",
    recommendations: [
      "Pursue with teaming partner for CMMI Level 3",
      "Highlight VA past performance prominently",
      "Propose phased NOC expansion plan",
      "Emphasize SDVOSB status and veteran hiring",
    ],
    riskFactors: [
      "CMMI gap may be disqualifying - verify with CO",
      "Tight proposal timeline (45 days)",
      "Competitive pricing environment",
    ],
    estimatedCompetitors: 8,
    competitiveAdvantages: [
      "Direct VA experience",
      "SDVOSB set-aside limits competition",
      "Strong technical team",
    ],
    competitiveDisadvantages: [
      "CMMI Level 3 gap",
      "Smaller company size",
    ],
    estimatedBidCost: "$75,000 - $100,000",
    estimatedLOE: "800 hours",
    keyPersonnelNeeded: [
      "Program Manager",
      "Technical Lead",
      "Cloud Architect",
      "Cybersecurity SME",
    ],
  },
  // Documents
  documents: [
    { id: "doc-1", name: "Solicitation.pdf", type: "pdf", size: 2500000, analyzed: true },
    { id: "doc-2", name: "Statement of Work.pdf", type: "pdf", size: 1200000, analyzed: true },
    { id: "doc-3", name: "Attachment A - Pricing Template.xlsx", type: "xlsx", size: 85000, analyzed: false },
    { id: "doc-4", name: "Attachment B - Past Performance Form.docx", type: "docx", size: 125000, analyzed: false },
  ],
  // Notes
  notes: [
    { id: "note-1", content: "Spoke with CO - CMMI Level 3 is preferred but not mandatory. Can propose path to certification.", category: "compliance", createdBy: "Sarah Johnson", createdAt: "2024-12-05" },
    { id: "note-2", content: "Potential teaming partner: TechVets Inc has CMMI Level 3 and interested in subcontract role.", category: "strategy", createdBy: "Mike Davis", createdAt: "2024-12-06" },
  ],
  // Team
  teamAssignments: [
    { userId: "user-001", name: "Sheyla Blackman", role: "Capture Manager" },
    { userId: "user-003", name: "Sarah Johnson", role: "Proposal Manager" },
  ],
};

const typeColors: Record<string, string> = {
  RFI: "bg-amber-500",
  RFP: "bg-blue-600",
  RFQ: "bg-cyan-500",
  SBIR: "bg-orange-500",
  IDIQ: "bg-emerald-500",
  Grant: "bg-green-600",
};

const reviewStatusColors: Record<string, string> = {
  new: "bg-gray-500",
  reviewing: "bg-blue-500",
  analyzed: "bg-purple-500",
  pursuing: "bg-green-500",
  "not-pursuing": "bg-red-500",
  submitted: "bg-indigo-500",
  won: "bg-emerald-500",
  lost: "bg-gray-600",
};

function StarRating({ rating, size = "md" }: { rating: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClass} ${
            star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

function ScoreBar({ label, score, color = "primary" }: { label: string; score: number; color?: string }) {
  const colorClass = 
    score >= 80 ? "bg-green-500" : 
    score >= 60 ? "bg-yellow-500" : 
    score >= 40 ? "bg-orange-500" : "bg-red-500";
  
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-medium">{score}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${colorClass} transition-all`} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

export default function SolicitationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [newNote, setNewNote] = useState("");
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const sol = mockSolicitation;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-2">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Solicitations
          </Button>
          <div className="flex items-center gap-3">
            <Badge className={`${typeColors[sol.type]} text-white`}>{sol.type}</Badge>
            <Badge className={reviewStatusColors[sol.reviewStatus]}>{sol.reviewStatus}</Badge>
            <Badge variant="outline">{sol.status}</Badge>
          </div>
          <h1 className="text-2xl font-bold mt-2">{sol.title}</h1>
          <p className="text-muted-foreground">{sol.externalId} • {sol.agency}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Fit Score</p>
              <p className="text-3xl font-bold text-primary">{sol.fitScore}%</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Rating</p>
              <StarRating rating={sol.fitRating} size="lg" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="default" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              onClick={() => setIsWizardOpen(true)}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Analyze Solicitation
            </Button>
            <Button variant="outline" asChild>
              <a href={sol.sourceUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Source
              </a>
            </Button>
            <Button variant="outline">
              <Star className="h-4 w-4 mr-2" />
              Track
            </Button>
          </div>
        </div>
      </div>

      {/* RFP Analyzer Wizard */}
      <RFPAnalyzerWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        solicitation={{
          id: sol.id,
          title: sol.title,
          agency: sol.agency,
          type: sol.type,
          responseDate: sol.responseDate,
        }}
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Response Due</p>
                <p className="font-semibold">{sol.responseDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Est. Value</p>
                <p className="font-semibold">{sol.estimatedValue}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Set-Aside</p>
                <p className="font-semibold">{sol.setAsideCode}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">NAICS</p>
                <p className="font-semibold">{sol.naicsCode}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Go/No-Go</p>
                <p className="font-semibold text-green-600 uppercase">{sol.fitAnalysis.goNoGoRecommendation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-6 w-full max-w-3xl">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
          <TabsTrigger value="analysis">Fit Analysis</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Description */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{sol.description}</p>
                <Separator className="my-4" />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Office</p>
                    <p className="font-medium">{sol.office}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Place of Performance</p>
                    <p className="font-medium">{sol.placeOfPerformance.city}, {sol.placeOfPerformance.state}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Period of Performance</p>
                    <p className="font-medium">{sol.extractedRequirements.periodOfPerformance}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Posted Date</p>
                    <p className="font-medium">{sol.postedDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Point of Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Point of Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-medium">{sol.pointOfContact.name}</p>
                <p className="text-sm text-muted-foreground">{sol.pointOfContact.email}</p>
                <p className="text-sm text-muted-foreground">{sol.pointOfContact.phone}</p>
              </CardContent>
            </Card>
          </div>

          {/* Fit Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Fit Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ScoreBar label="Technical Fit" score={sol.fitAnalysis.technicalFit} />
                <ScoreBar label="Business Fit" score={sol.fitAnalysis.businessFit} />
                <ScoreBar label="Compliance Fit" score={sol.fitAnalysis.complianceFit} />
                <ScoreBar label="Competitive Fit" score={sol.fitAnalysis.competitiveFit} />
              </div>
            </CardContent>
          </Card>

          {/* Key Dates */}
          <Card>
            <CardHeader>
              <CardTitle>Key Dates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Questions Due</p>
                    <p className="font-medium">{sol.extractedRequirements.questionsDeadline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-lg border-2 border-primary">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Proposal Due</p>
                    <p className="font-medium text-primary">{sol.extractedRequirements.proposalDeadline}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Requirements Tab */}
        <TabsContent value="requirements" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Technical Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Technical Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.extractedRequirements.technicalRequirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 mt-0.5 text-muted-foreground" />
                      {req}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card>
              <CardHeader>
                <CardTitle>Required Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {sol.extractedRequirements.certifications.map((cert, i) => (
                    <Badge key={i} variant="outline">{cert}</Badge>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Clearance Level</span>
                    <span className="font-medium">{sol.extractedRequirements.clearanceLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Experience Required</span>
                    <span className="font-medium">{sol.extractedRequirements.experienceYears} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Past Performance</span>
                    <span className="font-medium">{sol.extractedRequirements.pastPerformanceRequired ? "Required" : "Not Required"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mandatory Requirements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-red-500" />
                  Mandatory Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.extractedRequirements.mandatoryRequirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <XCircle className="h-4 w-4 mt-0.5 text-red-500" />
                      {req}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Desired Requirements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Desired Requirements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.extractedRequirements.desiredRequirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-green-500" />
                      {req}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Evaluation Criteria */}
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Criteria</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sol.extractedRequirements.evaluationCriteria.map((criteria, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{criteria.criterion}</span>
                      <Badge>{criteria.weight}%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{criteria.description}</p>
                    <Progress value={criteria.weight} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Deliverables */}
          <Card>
            <CardHeader>
              <CardTitle>Deliverables</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {sol.extractedRequirements.deliverables.map((del, i) => (
                  <Badge key={i} variant="secondary">{del}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-4">
          {/* Go/No-Go Recommendation */}
          <Card className={`border-2 ${
            sol.fitAnalysis.goNoGoRecommendation === "go" ? "border-green-500 bg-green-50 dark:bg-green-950" :
            sol.fitAnalysis.goNoGoRecommendation === "no-go" ? "border-red-500 bg-red-50 dark:bg-red-950" :
            "border-yellow-500 bg-yellow-50 dark:bg-yellow-950"
          }`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Go/No-Go Recommendation</span>
                <Badge className={`text-lg px-4 py-1 ${
                  sol.fitAnalysis.goNoGoRecommendation === "go" ? "bg-green-500" :
                  sol.fitAnalysis.goNoGoRecommendation === "no-go" ? "bg-red-500" :
                  "bg-yellow-500"
                }`}>
                  {sol.fitAnalysis.goNoGoRecommendation.toUpperCase()}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold">{sol.fitAnalysis.overallScore}%</p>
                  <p className="text-sm text-muted-foreground">Overall Fit Score</p>
                </div>
                <div className="text-center">
                  <StarRating rating={sol.fitAnalysis.overallRating} size="lg" />
                  <p className="text-sm text-muted-foreground mt-1">Fit Rating</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold">~{sol.fitAnalysis.estimatedCompetitors}</p>
                  <p className="text-sm text-muted-foreground">Est. Competitors</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Capability Match */}
          <Card>
            <CardHeader>
              <CardTitle>ITMC Capability Match</CardTitle>
              <CardDescription>How ITMC capabilities align with solicitation requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sol.fitAnalysis.capabilityMatches.map((match, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      {match.itmcHas ? (
                        <CheckCircle className={`h-5 w-5 ${
                          match.strength === "strong" ? "text-green-500" :
                          match.strength === "moderate" ? "text-yellow-500" :
                          "text-orange-500"
                        }`} />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                      <div>
                        <p className="font-medium">{match.capability}</p>
                        {match.evidence && (
                          <p className="text-xs text-muted-foreground">{match.evidence}</p>
                        )}
                        {match.notes && (
                          <p className="text-xs text-yellow-600">{match.notes}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {match.required && <Badge variant="outline" className="text-xs">Required</Badge>}
                      <Badge className={`${
                        match.strength === "strong" ? "bg-green-500" :
                        match.strength === "moderate" ? "bg-yellow-500" :
                        match.strength === "weak" ? "bg-orange-500" :
                        "bg-red-500"
                      }`}>
                        {match.strength}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Strengths, Weaknesses, Gaps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-green-600 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.fitAnalysis.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 mt-0.5 text-green-500" />
                      {s}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-yellow-600 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Weaknesses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.fitAnalysis.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <AlertTriangle className="h-4 w-4 mt-0.5 text-yellow-500" />
                      {w}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-red-600 flex items-center gap-2">
                  <XCircle className="h-5 w-5" />
                  Gaps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.fitAnalysis.gaps.map((g, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <XCircle className="h-4 w-4 mt-0.5 text-red-500" />
                      {g}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations & Risks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.fitAnalysis.recommendations.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="h-4 w-4 mt-0.5 text-primary" />
                      {r}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Risk Factors</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {sol.fitAnalysis.riskFactors.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <AlertCircle className="h-4 w-4 mt-0.5 text-red-500" />
                      {r}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Resource Estimates */}
          <Card>
            <CardHeader>
              <CardTitle>Resource Estimates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Est. Bid Cost</p>
                  <p className="text-xl font-bold">{sol.fitAnalysis.estimatedBidCost}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Est. LOE</p>
                  <p className="text-xl font-bold">{sol.fitAnalysis.estimatedLOE}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground mb-2">Key Personnel Needed</p>
                  <div className="flex flex-wrap gap-2">
                    {sol.fitAnalysis.keyPersonnelNeeded?.map((p, i) => (
                      <Badge key={i} variant="secondary">{p}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Documents</CardTitle>
                <Button>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Document
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sol.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(doc.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {doc.analyzed ? (
                        <Badge className="bg-green-500">Analyzed</Badge>
                      ) : (
                        <Badge variant="outline">Pending</Badge>
                      )}
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Team Assignments</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Team Member
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sol.teamAssignments.map((member, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notes Tab */}
        <TabsContent value="notes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add Note</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Textarea
                  placeholder="Add a note about this solicitation..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  rows={3}
                />
                <div className="flex justify-between">
                  <Select defaultValue="general">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="pricing">Pricing</SelectItem>
                      <SelectItem value="compliance">Compliance</SelectItem>
                      <SelectItem value="strategy">Strategy</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Add Note
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notes History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sol.notes.map((note) => (
                  <div key={note.id} className="p-4 rounded-lg border">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{note.category}</Badge>
                        <span className="text-sm text-muted-foreground">{note.createdBy}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{note.createdAt}</span>
                    </div>
                    <p className="text-sm">{note.content}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
