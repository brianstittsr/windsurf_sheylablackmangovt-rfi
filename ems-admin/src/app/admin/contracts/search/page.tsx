"use client";

import { useState } from "react";
import {
  Search,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Globe,
  Database,
  Shield,
  Layers,
  Code,
  FileText,
  Settings,
  Zap,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface TodoItem {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  category: string;
}

const procurementTodoItems: TodoItem[] = [
  // Project Setup
  {
    id: "proc-1",
    title: "Set up React project with TypeScript",
    description: "Initialize React 18 with TypeScript, configure tsconfig.json",
    status: "completed",
    category: "Project Setup",
  },
  {
    id: "proc-2",
    title: "Configure Tailwind CSS",
    description: "Install and configure Tailwind CSS with custom theme",
    status: "completed",
    category: "Project Setup",
  },
  {
    id: "proc-3",
    title: "Set up Firebase project and configuration",
    description: "Create Firebase project, configure Firestore, Auth, Analytics",
    status: "in-progress",
    category: "Project Setup",
  },
  {
    id: "proc-4",
    title: "Implement core type definitions",
    description: "Create Solicitation, SearchFilters, PlatformCredentials interfaces",
    status: "pending",
    category: "Project Setup",
  },
  // Service Layer
  {
    id: "proc-5",
    title: "Create base service classes",
    description: "Implement singleton pattern for all platform services",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "proc-6",
    title: "Implement SAM.gov service",
    description: "Integrate SAM.gov API with X-Api-Key authentication",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "proc-7",
    title: "Implement FPDS.gov service",
    description: "Integrate FPDS Atom feed for contract award data",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "proc-8",
    title: "Implement DC Contracts service",
    description: "Integrate DC.gov contracts API (public, no auth required)",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "proc-9",
    title: "Implement Emma (MSRB) service",
    description: "Integrate municipal securities platform with session auth",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "proc-10",
    title: "Implement Bonfire platforms service",
    description: "Integrate CCSD and MD Courts Bonfire instances",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "proc-11",
    title: "Implement BidNet Direct service",
    description: "Integrate BidNet marketplace (no auth for basic access)",
    status: "pending",
    category: "Service Layer",
  },
  {
    id: "proc-12",
    title: "Implement Montgomery County service",
    description: "Integrate Montgomery County MD CVRS system",
    status: "pending",
    category: "Service Layer",
  },
  // Aggregation & Auth
  {
    id: "proc-13",
    title: "Create multi-platform aggregation service",
    description: "Build unified search across all platforms with Promise.allSettled",
    status: "pending",
    category: "Aggregation",
  },
  {
    id: "proc-14",
    title: "Implement deduplication logic",
    description: "Remove duplicate solicitations based on title + agency key",
    status: "pending",
    category: "Aggregation",
  },
  {
    id: "proc-15",
    title: "Build authentication/credential management",
    description: "Secure storage for platform credentials in Firebase",
    status: "pending",
    category: "Authentication",
  },
  {
    id: "proc-16",
    title: "Implement platform connection testing",
    description: "Test connection method for each platform",
    status: "pending",
    category: "Authentication",
  },
  // UI Components
  {
    id: "proc-17",
    title: "Create dashboard components",
    description: "Build StatsCard, RecentSolicitations, ChartComponents",
    status: "pending",
    category: "UI Components",
  },
  {
    id: "proc-18",
    title: "Build search interface",
    description: "Create SearchForm with advanced filters and preset searches",
    status: "pending",
    category: "UI Components",
  },
  {
    id: "proc-19",
    title: "Create search results display",
    description: "Build paginated SearchResults with sorting options",
    status: "pending",
    category: "UI Components",
  },
  {
    id: "proc-20",
    title: "Build SolicitationCard component",
    description: "Individual opportunity display with key details",
    status: "pending",
    category: "UI Components",
  },
  {
    id: "proc-21",
    title: "Implement platform management UI",
    description: "PlatformStatusCard, CredentialManagement, PlatformConfigForm",
    status: "pending",
    category: "UI Components",
  },
  // Features
  {
    id: "proc-22",
    title: "Add export/reporting features",
    description: "Implement JSON, CSV, PDF export formats",
    status: "pending",
    category: "Features",
  },
  {
    id: "proc-23",
    title: "Configure routing",
    description: "Set up React Router with SearchPage, DashboardPage, etc.",
    status: "pending",
    category: "Features",
  },
  {
    id: "proc-24",
    title: "Add error handling and loading states",
    description: "Implement graceful degradation with mock data fallback",
    status: "pending",
    category: "Features",
  },
  {
    id: "proc-25",
    title: "Implement caching for performance",
    description: "Cache API responses to reduce load and improve speed",
    status: "pending",
    category: "Features",
  },
  // Testing & Deployment
  {
    id: "proc-26",
    title: "Add automated testing",
    description: "Unit tests for services, integration tests for API calls",
    status: "pending",
    category: "Testing",
  },
  {
    id: "proc-27",
    title: "Deploy to production",
    description: "Configure deployment pipeline and environment variables",
    status: "pending",
    category: "Deployment",
  },
];

const categories = [...new Set(procurementTodoItems.map((item) => item.category))];

const platformInfo = [
  {
    name: "SAM.gov",
    description: "Federal contract opportunities",
    auth: "API Key",
    icon: Globe,
  },
  {
    name: "FPDS.gov",
    description: "Federal procurement data",
    auth: "Public Feed",
    icon: Database,
  },
  {
    name: "DC Contracts",
    description: "Washington DC government",
    auth: "None",
    icon: FileText,
  },
  {
    name: "Emma (MSRB)",
    description: "Municipal securities",
    auth: "Session",
    icon: Shield,
  },
  {
    name: "Bonfire",
    description: "Education & judicial",
    auth: "Session",
    icon: Layers,
  },
  {
    name: "BidNet Direct",
    description: "Multi-agency marketplace",
    auth: "None",
    icon: Users,
  },
];

export default function ContractsSearchPage() {
  const [todos, setTodos] = useState(procurementTodoItems);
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
          <h1 className="text-3xl font-bold">Government Contracts</h1>
          <p className="text-muted-foreground">
            Multi-platform procurement data extraction system
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a
              href="https://sam.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              SAM.gov
            </a>
          </Button>
          <Button>
            <Search className="h-4 w-4 mr-2" />
            Search All Platforms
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

      {/* Platform Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5" />
            Supported Platforms
          </CardTitle>
          <CardDescription>
            Government contracting platforms to integrate
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {platformInfo.map((platform) => (
              <div
                key={platform.name}
                className="flex flex-col items-center p-4 rounded-lg border bg-card text-center"
              >
                <platform.icon className="h-8 w-8 text-primary mb-2" />
                <p className="font-medium text-sm">{platform.name}</p>
                <p className="text-xs text-muted-foreground">
                  {platform.description}
                </p>
                <Badge variant="outline" className="mt-2 text-xs">
                  {platform.auth}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Todo List */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Checklist</CardTitle>
          <CardDescription>
            Tasks required to build the multi-platform procurement tracker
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
              <TabsList className="flex-wrap h-auto">
                <TabsTrigger value="all">All</TabsTrigger>
                {categories.map((cat) => (
                  <TabsTrigger key={cat} value={cat} className="text-xs">
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Task List */}
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors cursor-pointer"
                onClick={() => toggleTodo(todo.id)}
              >
                <div className="mt-0.5">{getStatusIcon(todo.status)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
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
