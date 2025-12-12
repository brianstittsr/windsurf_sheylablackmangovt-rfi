"use client";

import { useState } from "react";
import {
  Database,
  RefreshCw,
  Search,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FileCode,
  Server,
  Shield,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface TodoItem {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  category: string;
}

const fpdsTodoItems: TodoItem[] = [
  // Data Access & API Setup
  {
    id: "fpds-1",
    title: "Set up FPDS Atom Feed Integration",
    description: "Configure base URL: https://www.fpds.gov/ezsearch/FEEDS/ATOM with PUBLIC feed",
    status: "pending",
    category: "API Setup",
  },
  {
    id: "fpds-2",
    title: "Implement URL Query Builder",
    description: "Build search URL constructor with proper encoding for KEYWORD, AGENCY, NAICS, etc.",
    status: "pending",
    category: "API Setup",
  },
  {
    id: "fpds-3",
    title: "Create Atom XML Parser",
    description: "Parse Atom 1.0 feed (RFC4287) and extract contract data from <entry> elements",
    status: "pending",
    category: "API Setup",
  },
  // Service Implementation
  {
    id: "fpds-4",
    title: "Create FpdsService Class",
    description: "Implement singleton service with searchContracts(), getContractDetails(), getDeletedContracts()",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "fpds-5",
    title: "Define FpdsContract Interface",
    description: "Create TypeScript interface with PIID, dates, dollar values, vendor info, classification",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "fpds-6",
    title: "Implement Data Transformation",
    description: "Transform FPDS data to PlatformSolicitation format for unified display",
    status: "pending",
    category: "Service Layer",
  },
  // Search Parameters
  {
    id: "fpds-7",
    title: "Implement Search Filters",
    description: "Support KEYWORD, CONTRACTING_AGENCY_NAME, VENDOR_NAME, PRINCIPAL_NAICS_CODE, PSC_CODE",
    status: "pending",
    category: "Search Features",
  },
  {
    id: "fpds-8",
    title: "Add Date Range Filters",
    description: "Implement SIGNED_DATE, LAST_MOD_DATE with range syntax [start,end]",
    status: "pending",
    category: "Search Features",
  },
  {
    id: "fpds-9",
    title: "Add Dollar Amount Filters",
    description: "Implement OBLIGATED_AMOUNT range filtering for contract values",
    status: "pending",
    category: "Search Features",
  },
  {
    id: "fpds-10",
    title: "Add Set-Aside Filtering",
    description: "Support TYPE_OF_SET_ASIDE for SBA, SDVOSB, 8(a) programs",
    status: "pending",
    category: "Search Features",
  },
  // UI Components
  {
    id: "fpds-11",
    title: "Build FPDS Search Form",
    description: "Create search interface with all supported filter parameters",
    status: "pending",
    category: "UI Components",
  },
  {
    id: "fpds-12",
    title: "Create Contract Results Table",
    description: "Display contracts with PIID, vendor, amount, dates, agency columns",
    status: "pending",
    category: "UI Components",
  },
  {
    id: "fpds-13",
    title: "Build Contract Detail View",
    description: "Show full contract details including vendor info, place of performance, modifications",
    status: "pending",
    category: "UI Components",
  },
  // Integration
  {
    id: "fpds-14",
    title: "Integrate with MultiPlatformService",
    description: "Add FPDS to unified search alongside SAM.gov, DC Contracts, etc.",
    status: "pending",
    category: "Integration",
  },
  {
    id: "fpds-15",
    title: "Implement CORS Proxy",
    description: "Set up backend proxy or Next.js API route to handle CORS restrictions",
    status: "pending",
    category: "Integration",
  },
  // Data Management
  {
    id: "fpds-16",
    title: "Implement Data Caching",
    description: "Cache FPDS responses to reduce API calls (feeds refresh daily after 9 AM ET)",
    status: "pending",
    category: "Data Management",
  },
  {
    id: "fpds-17",
    title: "Add Incremental Sync",
    description: "Use LAST_MOD_DATE to fetch only updated contracts since last sync",
    status: "pending",
    category: "Data Management",
  },
  {
    id: "fpds-18",
    title: "Handle Deleted Records",
    description: "Implement FEEDNAME=DELETED feed to track removed contracts",
    status: "pending",
    category: "Data Management",
  },
  // Error Handling
  {
    id: "fpds-19",
    title: "Add Error Handling & Fallbacks",
    description: "Implement try/catch with mock data fallback for development",
    status: "pending",
    category: "Error Handling",
  },
  {
    id: "fpds-20",
    title: "Implement Rate Limiting",
    description: "Respect 10 records/thread limit, max 10 parallel threads (100 total)",
    status: "pending",
    category: "Error Handling",
  },
];

const categories = [...new Set(fpdsTodoItems.map((item) => item.category))];

export default function FpdsPage() {
  const [todos, setTodos] = useState(fpdsTodoItems);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              status:
                todo.status === "completed"
                  ? "pending"
                  : todo.status === "pending"
                  ? "in-progress"
                  : "completed",
            }
          : todo
      )
    );
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch =
      searchQuery === "" ||
      todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      todo.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || todo.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const completedCount = todos.filter((t) => t.status === "completed").length;
  const inProgressCount = todos.filter((t) => t.status === "in-progress").length;
  const progress = Math.round((completedCount / todos.length) * 100);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case "in-progress":
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">FPDS Integration</h1>
          <p className="text-muted-foreground">
            Federal Procurement Data System - Contract Award Data
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a
              href="https://www.fpds.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              FPDS.gov
            </a>
          </Button>
          <Button>
            <Search className="h-4 w-4 mr-2" />
            Search Contracts
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Implementation Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{progress}%</div>
            <Progress value={progress} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todos.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {inProgressCount}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {completedCount}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* FPDS Info Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            About FPDS Integration
          </CardTitle>
          <CardDescription>
            Federal Procurement Data System - Next Generation (FPDS-NG)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <Server className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium">Public Atom Feed</p>
                <p className="text-sm text-muted-foreground">
                  No authentication required for public contract data
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileCode className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium">XML Data Format</p>
                <p className="text-sm text-muted-foreground">
                  Atom 1.0 specification (RFC4287)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium">Daily Refresh</p>
                <p className="text-sm text-muted-foreground">
                  Data updated daily by 9:00 PM Eastern
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Todo List */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Checklist</CardTitle>
          <CardDescription>
            Tasks required to build out the FPDS integration
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs
              value={selectedCategory}
              onValueChange={setSelectedCategory}
              className="w-auto"
            >
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                {categories.map((cat) => (
                  <TabsTrigger key={cat} value={cat}>
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Task List */}
          <div className="space-y-3">
            {filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer"
                onClick={() => toggleTodo(todo.id)}
              >
                <div className="mt-0.5">{getStatusIcon(todo.status)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p
                      className={`font-medium ${
                        todo.status === "completed"
                          ? "line-through text-muted-foreground"
                          : ""
                      }`}
                    >
                      {todo.title}
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {todo.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {todo.description}
                  </p>
                </div>
                <Badge
                  variant={
                    todo.status === "completed"
                      ? "default"
                      : todo.status === "in-progress"
                      ? "secondary"
                      : "outline"
                  }
                >
                  {todo.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
