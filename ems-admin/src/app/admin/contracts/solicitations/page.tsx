"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  Search,
  RefreshCw,
  Filter,
  Download,
  ExternalLink,
  Calendar,
  Building2,
  DollarSign,
  Clock,
  MoreHorizontal,
  Eye,
  Star,
  List,
  LayoutGrid,
  Tag,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Solicitation Types
type SolicitationType = "RFI" | "RFP" | "RFQ" | "IFB" | "SOW" | "BOA" | "BPA" | "IDIQ" | "GSA" | "SBIR" | "STTR" | "Grant" | "Other";

const SOLICITATION_TYPES: { value: SolicitationType | "all"; label: string; description: string }[] = [
  { value: "all", label: "All Types", description: "Show all solicitation types" },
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

const typeColors: Record<SolicitationType, string> = {
  RFI: "bg-amber-500",
  RFP: "bg-blue-600",
  RFQ: "bg-cyan-500",
  IFB: "bg-indigo-500",
  SOW: "bg-violet-500",
  BOA: "bg-pink-500",
  BPA: "bg-rose-500",
  IDIQ: "bg-emerald-500",
  GSA: "bg-lime-600",
  SBIR: "bg-orange-500",
  STTR: "bg-orange-600",
  Grant: "bg-green-600",
  Other: "bg-gray-500",
};

// Fit Rating type
type FitRating = 1 | 2 | 3 | 4 | 5;

// Mock solicitation data with types and fit ratings
const mockSolicitations = [
  {
    id: "SOL-2024-001",
    title: "IT Infrastructure Modernization Services",
    type: "RFP" as SolicitationType,
    agency: "Department of Veterans Affairs",
    office: "Office of Information Technology",
    postedDate: "2024-12-01",
    responseDate: "2025-01-15",
    naicsCode: "541512",
    setAside: "SDVOSB",
    source: "sam.gov",
    status: "active",
    estimatedValue: "$5M - $10M",
    fitRating: 4 as FitRating,
    fitScore: 78,
    reviewStatus: "analyzing",
  },
  {
    id: "SOL-2024-002",
    title: "Cloud Migration and Support",
    type: "RFP" as SolicitationType,
    agency: "General Services Administration",
    office: "Federal Acquisition Service",
    postedDate: "2024-12-05",
    responseDate: "2025-01-20",
    naicsCode: "541519",
    setAside: "8(a)",
    source: "sam.gov",
    status: "active",
    estimatedValue: "$2M - $5M",
    fitRating: 5 as FitRating,
    fitScore: 92,
    reviewStatus: "pursuing",
  },
  {
    id: "DC-2024-0045",
    title: "Website Redesign and Development",
    type: "RFQ" as SolicitationType,
    agency: "DC Government",
    office: "Office of the Chief Technology Officer",
    postedDate: "2024-12-08",
    responseDate: "2025-01-10",
    naicsCode: "541511",
    setAside: "CBE",
    source: "dc.gov",
    status: "active",
    estimatedValue: "$500K - $1M",
    fitRating: 3 as FitRating,
    fitScore: 65,
    reviewStatus: "reviewed",
  },
  {
    id: "RFI-2024-0089",
    title: "Market Research: AI/ML Solutions for Healthcare",
    type: "RFI" as SolicitationType,
    agency: "Department of Veterans Affairs",
    office: "Office of Healthcare Innovation",
    postedDate: "2024-12-10",
    responseDate: "2025-01-05",
    naicsCode: "541715",
    setAside: "None",
    source: "sam.gov",
    status: "active",
    estimatedValue: "TBD",
    fitRating: 4 as FitRating,
    fitScore: 82,
    reviewStatus: "new",
  },
  {
    id: "SBIR-2024-DOD-001",
    title: "SBIR Phase I: Cybersecurity Threat Detection",
    type: "SBIR" as SolicitationType,
    agency: "Department of Defense",
    office: "Defense Advanced Research Projects Agency",
    postedDate: "2024-11-15",
    responseDate: "2025-02-15",
    naicsCode: "541512",
    setAside: "Small Business",
    source: "sam.gov",
    status: "active",
    estimatedValue: "$150K - $250K",
    fitRating: 2 as FitRating,
    fitScore: 45,
    reviewStatus: "not-pursuing",
  },
  {
    id: "IDIQ-2024-GSA-MAS",
    title: "IT Professional Services - Multiple Award Schedule",
    type: "IDIQ" as SolicitationType,
    agency: "General Services Administration",
    office: "Federal Acquisition Service",
    postedDate: "2024-10-01",
    responseDate: "2025-03-31",
    naicsCode: "541512",
    setAside: "None",
    source: "sam.gov",
    status: "active",
    estimatedValue: "$50M ceiling",
    fitRating: 3 as FitRating,
    fitScore: 58,
    reviewStatus: "reviewing",
  },
  {
    id: "GRANT-2024-ED-001",
    title: "Education Technology Innovation Grant",
    type: "Grant" as SolicitationType,
    agency: "Department of Education",
    office: "Office of Educational Technology",
    postedDate: "2024-12-01",
    responseDate: "2025-02-28",
    naicsCode: "611710",
    setAside: "None",
    source: "sam.gov",
    status: "active",
    estimatedValue: "$500K - $2M",
    fitRating: 1 as FitRating,
    fitScore: 25,
    reviewStatus: "not-pursuing",
  },
  {
    id: "BN-2024-789",
    title: "Educational Software Licensing",
    type: "RFQ" as SolicitationType,
    agency: "Clark County School District",
    office: "Procurement Division",
    postedDate: "2024-12-10",
    responseDate: "2025-02-01",
    naicsCode: "511210",
    setAside: "None",
    source: "bidnet",
    status: "active",
    estimatedValue: "$1M - $2M",
    fitRating: 3 as FitRating,
    fitScore: 55,
    reviewStatus: "new",
  },
];

// Star Rating Component
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

// Fit Score Badge
function FitScoreBadge({ score }: { score: number }) {
  const colorClass = 
    score >= 80 ? "bg-green-500" : 
    score >= 60 ? "bg-yellow-500" : 
    score >= 40 ? "bg-orange-500" : "bg-red-500";
  
  return (
    <div className="flex items-center gap-2">
      <div className={`w-8 h-8 rounded-full ${colorClass} flex items-center justify-center text-white text-xs font-bold`}>
        {score}
      </div>
    </div>
  );
}

const reviewStatusColors: Record<string, string> = {
  new: "bg-gray-500",
  reviewing: "bg-blue-500",
  analyzed: "bg-purple-500",
  pursuing: "bg-green-500",
  "not-pursuing": "bg-red-500",
  submitted: "bg-indigo-500",
};

const sourceColors: Record<string, string> = {
  "sam.gov": "bg-blue-500",
  "dc.gov": "bg-purple-500",
  fpds: "bg-green-500",
  bidnet: "bg-teal-500",
  emma: "bg-orange-500",
  bonfire: "bg-red-500",
};

export default function SolicitationsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<SolicitationType | "all">("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"list" | "card">("list");

  const handleViewSolicitation = (id: string) => {
    router.push(`/admin/contracts/solicitations/${id}`);
  };

  const filteredSolicitations = mockSolicitations.filter((sol) => {
    const matchesSearch =
      searchQuery === "" ||
      sol.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sol.agency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sol.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || sol.type === typeFilter;
    const matchesSource = sourceFilter === "all" || sol.source === sourceFilter;
    const matchesStatus = statusFilter === "all" || sol.status === statusFilter;
    return matchesSearch && matchesType && matchesSource && matchesStatus;
  });

  const activeCount = mockSolicitations.filter((s) => s.status === "active").length;
  const totalValue = mockSolicitations.length;

  // Count by type for stats
  const typeCounts = mockSolicitations.reduce((acc, sol) => {
    acc[sol.type] = (acc[sol.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Solicitations</h1>
          <p className="text-muted-foreground">
            Browse and track government contract opportunities
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Sync All
          </Button>
          <Button>
            <Search className="h-4 w-4 mr-2" />
            New Search
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Solicitations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalValue}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Closing This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">2</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Saved/Tracked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">3</div>
          </CardContent>
        </Card>
      </div>

      {/* Type Quick Filters */}
      <div className="flex flex-wrap gap-2">
        <TooltipProvider>
          {SOLICITATION_TYPES.slice(0, 8).map((type) => (
            <Tooltip key={type.value}>
              <TooltipTrigger asChild>
                <Button
                  variant={typeFilter === type.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTypeFilter(type.value)}
                  className={typeFilter === type.value && type.value !== "all" ? `${typeColors[type.value as SolicitationType]} text-white border-0` : ""}
                >
                  {type.label}
                  {type.value !== "all" && typeCounts[type.value] && (
                    <span className="ml-1 text-xs opacity-70">({typeCounts[type.value]})</span>
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{type.description}</p>
              </TooltipContent>
            </Tooltip>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                More Types
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {SOLICITATION_TYPES.slice(8).map((type) => (
                <DropdownMenuItem
                  key={type.value}
                  onClick={() => setTypeFilter(type.value)}
                >
                  <span className={`w-2 h-2 rounded-full mr-2 ${typeColors[type.value as SolicitationType] || ""}`} />
                  {type.label}
                  {typeCounts[type.value] && (
                    <span className="ml-auto text-xs text-muted-foreground">({typeCounts[type.value]})</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </TooltipProvider>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search solicitations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as SolicitationType | "all")}>
          <SelectTrigger className="w-40">
            <Tag className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            {SOLICITATION_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                <div className="flex items-center">
                  {type.value !== "all" && (
                    <span className={`w-2 h-2 rounded-full mr-2 ${typeColors[type.value as SolicitationType]}`} />
                  )}
                  {type.label}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sourceFilter} onValueChange={setSourceFilter}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Source" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sources</SelectItem>
            <SelectItem value="sam.gov">SAM.gov</SelectItem>
            <SelectItem value="fpds">FPDS</SelectItem>
            <SelectItem value="dc.gov">DC.gov</SelectItem>
            <SelectItem value="bidnet">BidNet</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex border rounded-md">
          <Button
            variant={viewMode === "list" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "card" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setViewMode("card")}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results */}
      {viewMode === "list" ? (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Solicitation</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-center">Fit</TableHead>
                <TableHead>Agency</TableHead>
                <TableHead>Response Date</TableHead>
                <TableHead>Set-Aside</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSolicitations.map((sol) => (
                <TableRow 
                  key={sol.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleViewSolicitation(sol.id)}
                >
                  <TableCell>
                    <div>
                      <p className="font-medium">{sol.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-sm text-muted-foreground">{sol.id}</p>
                        {sol.reviewStatus && (
                          <Badge className={`${reviewStatusColors[sol.reviewStatus] || "bg-gray-500"} text-white text-xs`}>
                            {sol.reviewStatus}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Badge className={`${typeColors[sol.type]} text-white`}>
                            {sol.type}
                          </Badge>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{SOLICITATION_TYPES.find(t => t.value === sol.type)?.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                  <TableCell>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <div className="flex flex-col items-center gap-1">
                            <FitScoreBadge score={sol.fitScore} />
                            <StarRating rating={sol.fitRating} />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Fit Score: {sol.fitScore}%</p>
                          <p>Rating: {sol.fitRating}/5 stars</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{sol.agency}</p>
                      <p className="text-xs text-muted-foreground">{sol.office}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{sol.responseDate}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{sol.setAside}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${sourceColors[sol.source]} text-white`}>
                      {sol.source}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={sol.status === "active" ? "default" : "secondary"}
                    >
                      {sol.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewSolicitation(sol.id)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Package
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Star className="h-4 w-4 mr-2" />
                          Track
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Open Source
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSolicitations.map((sol) => (
            <Card 
              key={sol.id} 
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleViewSolicitation(sol.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger>
                          <Badge className={`${typeColors[sol.type]} text-white`}>
                            {sol.type}
                          </Badge>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{SOLICITATION_TYPES.find(t => t.value === sol.type)?.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <Badge className={`${sourceColors[sol.source]} text-white`}>
                      {sol.source}
                    </Badge>
                    {sol.reviewStatus && (
                      <Badge className={`${reviewStatusColors[sol.reviewStatus] || "bg-gray-500"} text-white`}>
                        {sol.reviewStatus}
                      </Badge>
                    )}
                  </div>
                  {/* Fit Score */}
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <div className="flex flex-col items-center">
                          <FitScoreBadge score={sol.fitScore} />
                          <StarRating rating={sol.fitRating} />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Fit Score: {sol.fitScore}%</p>
                        <p>Rating: {sol.fitRating}/5 stars</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <CardTitle className="text-lg mt-2 line-clamp-2">{sol.title}</CardTitle>
                <CardDescription>{sol.id}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">{sol.agency}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Due: {sol.responseDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span>{sol.estimatedValue}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge variant="outline">{sol.setAside}</Badge>
                  <Badge variant="outline">{sol.naicsCode}</Badge>
                </div>
                <div className="flex gap-2 mt-4" onClick={(e) => e.stopPropagation()}>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleViewSolicitation(sol.id)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Package
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Star className="h-4 w-4 mr-1" />
                    Track
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
