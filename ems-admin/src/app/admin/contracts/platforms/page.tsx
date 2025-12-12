"use client";

import {
  Briefcase,
  Plus,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle,
  ExternalLink,
  Key,
  Globe,
  Database,
  FileText,
  Shield,
  Layers,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const platforms = [
  {
    id: "sam-gov",
    name: "SAM.gov",
    description: "Federal contract opportunities and entity registration",
    baseUrl: "https://api.sam.gov",
    authType: "API Key",
    status: "disconnected",
    icon: Globe,
    color: "bg-blue-500",
    categories: ["Federal", "Contracts", "Grants"],
  },
  {
    id: "fpds",
    name: "FPDS.gov",
    description: "Federal Procurement Data System - Contract awards",
    baseUrl: "https://www.fpds.gov",
    authType: "Public Feed",
    status: "connected",
    icon: Database,
    color: "bg-green-500",
    categories: ["Federal", "Awards", "Historical"],
  },
  {
    id: "dc-contracts",
    name: "DC Contracts",
    description: "Washington DC government solicitations",
    baseUrl: "https://contracts.ocp.dc.gov",
    authType: "None",
    status: "connected",
    icon: FileText,
    color: "bg-purple-500",
    categories: ["Local", "DC"],
  },
  {
    id: "emma",
    name: "Emma (MSRB)",
    description: "Municipal Securities Rulemaking Board",
    baseUrl: "https://emma.msrb.org",
    authType: "Session",
    status: "disconnected",
    icon: Shield,
    color: "bg-orange-500",
    categories: ["Municipal", "Bonds"],
  },
  {
    id: "bonfire-ccsd",
    name: "Bonfire - CCSD",
    description: "Clark County School District procurement",
    baseUrl: "https://ccsd.bonfirehub.com",
    authType: "Session",
    status: "disconnected",
    icon: Layers,
    color: "bg-red-500",
    categories: ["Education", "Local"],
  },
  {
    id: "bonfire-mdcourts",
    name: "Bonfire - MD Courts",
    description: "Maryland Judiciary procurement",
    baseUrl: "https://mdcourts.bonfirehub.com",
    authType: "Session",
    status: "disconnected",
    icon: Layers,
    color: "bg-red-500",
    categories: ["Judicial", "State"],
  },
  {
    id: "bidnet",
    name: "BidNet Direct",
    description: "Multi-agency procurement marketplace",
    baseUrl: "https://www.bidnetdirect.com",
    authType: "None",
    status: "connected",
    icon: Users,
    color: "bg-teal-500",
    categories: ["Multi-Agency", "Marketplace"],
  },
  {
    id: "montgomery",
    name: "Montgomery County MD",
    description: "Montgomery County CVRS system",
    baseUrl: "https://azex32.montgomerycountymd.gov/cvrs",
    authType: "Session",
    status: "disconnected",
    icon: FileText,
    color: "bg-indigo-500",
    categories: ["Local", "Maryland"],
  },
];

export default function PlatformsPage() {
  const connectedCount = platforms.filter((p) => p.status === "connected").length;
  const disconnectedCount = platforms.filter((p) => p.status === "disconnected").length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "connected":
        return <Badge className="bg-green-500">Connected</Badge>;
      case "error":
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="secondary">Disconnected</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Platform Management</h1>
          <p className="text-muted-foreground">
            Configure and manage procurement platform connections
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Test All
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Platform
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Platforms
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{platforms.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Connected
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{connectedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Needs Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{disconnectedCount}</div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {platforms.map((platform) => (
          <Card key={platform.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg ${platform.color} flex items-center justify-center`}
                  >
                    <platform.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{platform.name}</CardTitle>
                    <CardDescription>{platform.description}</CardDescription>
                  </div>
                </div>
                {getStatusBadge(platform.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Base URL</span>
                  <a
                    href={platform.baseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    {platform.baseUrl.replace("https://", "")}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Authentication</span>
                  <div className="flex items-center gap-1">
                    <Key className="h-3 w-3" />
                    <span>{platform.authType}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {platform.categories.map((cat) => (
                    <Badge key={cat} variant="outline" className="text-xs">
                      {cat}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">
                    Configure
                  </Button>
                  <Button size="sm" className="flex-1">
                    Test Connection
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
