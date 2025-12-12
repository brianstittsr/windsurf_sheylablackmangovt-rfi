"use client";

import { useState } from "react";
import {
  Upload,
  FileText,
  ClipboardList,
  Briefcase,
  Users,
  Code,
  Settings,
  DollarSign,
  CheckSquare,
  FileOutput,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  AlertCircle,
  Loader2,
  Sparkles,
  Clock,
  Target,
  Shield,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Wizard Steps Configuration
const WIZARD_STEPS = [
  { id: 1, title: "Document Upload", icon: Upload, description: "Upload RFP and capture basic info" },
  { id: 2, title: "Requirements", icon: ClipboardList, description: "Analyze requirements" },
  { id: 3, title: "Scope of Work", icon: Briefcase, description: "Break down work requirements" },
  { id: 4, title: "Team & Capabilities", icon: Users, description: "Map capabilities to requirements" },
  { id: 5, title: "Technical Approach", icon: Code, description: "Develop technical solution" },
  { id: 6, title: "Management", icon: Settings, description: "Management approach" },
  { id: 7, title: "Pricing", icon: DollarSign, description: "Cost volume" },
  { id: 8, title: "Compliance", icon: CheckSquare, description: "Compliance matrix" },
  { id: 9, title: "Review & Export", icon: FileOutput, description: "Final review" },
];

interface RFPAnalyzerWizardProps {
  isOpen: boolean;
  onClose: () => void;
  solicitation: {
    id: string;
    title: string;
    agency: string;
    type: string;
    responseDate: string;
  };
}

export function RFPAnalyzerWizard({ isOpen, onClose, solicitation }: RFPAnalyzerWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  
  // Form state for each step
  const [formData, setFormData] = useState({
    // Step 1: Document Upload
    uploadedFiles: [] as File[],
    internalProjectName: "",
    bidDecision: "pending" as "pending" | "go" | "no-go" | "conditional",
    proposalManager: "",
    internalDeadline: "",
    
    // Step 2: Requirements (AI extracted)
    extractedRequirements: {
      mandatory: [] as string[],
      desirable: [] as string[],
      technical: [] as string[],
      security: [] as string[],
    },
    
    // Step 3: Scope of Work
    tasks: [] as { id: string; title: string; description: string }[],
    deliverables: [] as { id: string; name: string; dueDate: string }[],
    
    // Step 4: Team
    keyPersonnel: [] as { name: string; role: string }[],
    capabilityGaps: [] as string[],
    
    // Step 5: Technical Approach
    technicalApproach: "",
    winThemes: [] as string[],
    
    // Step 6: Management
    managementApproach: "",
    riskRegister: [] as { risk: string; mitigation: string }[],
    
    // Step 7: Pricing
    pricingStructure: "ffp" as "ffp" | "tm" | "cost_plus",
    totalEstimate: "",
    
    // Step 8: Compliance
    complianceItems: [] as { requirement: string; status: "compliant" | "partial" | "non_compliant" }[],
    
    // Step 9: Review
    reviewNotes: "",
  });

  const handleNext = () => {
    if (currentStep < 9) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setIsAnalyzing(false);
    setAnalysisComplete(true);
    
    // Populate with mock extracted data
    setFormData((prev) => ({
      ...prev,
      extractedRequirements: {
        mandatory: [
          "Must be SDVOSB certified",
          "Minimum 5 years federal IT experience",
          "Secret clearance capability",
          "FedRAMP authorized cloud solutions",
          "ISO 27001 certification",
        ],
        desirable: [
          "VA-specific experience preferred",
          "Agile/DevSecOps methodology",
          "ITIL certification",
          "CMMI Level 3",
        ],
        technical: [
          "Cloud migration experience (AWS/Azure)",
          "Network infrastructure design",
          "Cybersecurity (NIST 800-53)",
          "System integration capabilities",
          "24/7 support operations",
        ],
        security: [
          "FISMA compliance",
          "FedRAMP Moderate",
          "NIST 800-53 controls",
          "Continuous monitoring",
        ],
      },
      tasks: [
        { id: "1", title: "Cloud Migration Planning", description: "Develop comprehensive migration strategy" },
        { id: "2", title: "Infrastructure Assessment", description: "Assess current infrastructure state" },
        { id: "3", title: "Security Implementation", description: "Implement security controls" },
        { id: "4", title: "Training & Documentation", description: "Provide training and documentation" },
      ],
      deliverables: [
        { id: "1", name: "Migration Plan", dueDate: "30 days after award" },
        { id: "2", name: "Security Assessment Report", dueDate: "60 days after award" },
        { id: "3", name: "Monthly Status Reports", dueDate: "Monthly" },
      ],
      complianceItems: [
        { requirement: "SDVOSB Certification", status: "compliant" },
        { requirement: "5 Years Federal Experience", status: "compliant" },
        { requirement: "Secret Clearance", status: "compliant" },
        { requirement: "FedRAMP Authorization", status: "compliant" },
        { requirement: "ISO 27001", status: "compliant" },
        { requirement: "CMMI Level 3", status: "partial" },
      ],
    }));
  };

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return "complete";
    if (stepId === currentStep) return "current";
    return "upcoming";
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <Step1DocumentUpload formData={formData} setFormData={setFormData} isAnalyzing={isAnalyzing} onAnalyze={handleAnalyze} analysisComplete={analysisComplete} />;
      case 2:
        return <Step2Requirements formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step3ScopeOfWork formData={formData} setFormData={setFormData} />;
      case 4:
        return <Step4TeamCapabilities formData={formData} setFormData={setFormData} />;
      case 5:
        return <Step5TechnicalApproach formData={formData} setFormData={setFormData} />;
      case 6:
        return <Step6ManagementApproach formData={formData} setFormData={setFormData} />;
      case 7:
        return <Step7Pricing formData={formData} setFormData={setFormData} />;
      case 8:
        return <Step8Compliance formData={formData} setFormData={setFormData} />;
      case 9:
        return <Step9ReviewExport formData={formData} solicitation={solicitation} />;
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="!max-w-[90vw] !w-[1200px] max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            RFP/RFI Analyzer Wizard
          </DialogTitle>
          <DialogDescription>
            {solicitation.title} • {solicitation.agency}
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between px-2 py-4 overflow-x-auto">
          {WIZARD_STEPS.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                    getStepStatus(step.id) === "complete"
                      ? "bg-green-500 border-green-500 text-white"
                      : getStepStatus(step.id) === "current"
                      ? "bg-primary border-primary text-white"
                      : "bg-muted border-muted-foreground/30 text-muted-foreground"
                  }`}
                >
                  {getStepStatus(step.id) === "complete" ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                <span className={`text-xs mt-1 text-center max-w-[60px] ${
                  getStepStatus(step.id) === "current" ? "text-primary font-medium" : "text-muted-foreground"
                }`}>
                  {step.title}
                </span>
              </div>
              {index < WIZARD_STEPS.length - 1 && (
                <div className={`w-8 h-0.5 mx-1 ${
                  getStepStatus(step.id) === "complete" ? "bg-green-500" : "bg-muted"
                }`} />
              )}
            </div>
          ))}
        </div>

        <Separator />

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto py-4 px-2">
          {renderStepContent()}
        </div>

        <Separator />

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {WIZARD_STEPS.length}
            </span>
            <Progress value={(currentStep / WIZARD_STEPS.length) * 100} className="w-32" />
          </div>

          {currentStep < 9 ? (
            <Button onClick={handleNext}>
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={onClose} className="bg-green-600 hover:bg-green-700">
              <Check className="h-4 w-4 mr-2" />
              Complete Analysis
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Step 1: Document Upload
function Step1DocumentUpload({ formData, setFormData, isAnalyzing, onAnalyze, analysisComplete }: any) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Solicitation Documents
          </CardTitle>
          <CardDescription>
            Upload the RFP/RFI document for AI analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors">
            <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground mb-2">
              Drag and drop files here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              Supports PDF, DOCX, and TXT files
            </p>
            <Input type="file" className="hidden" id="file-upload" accept=".pdf,.docx,.txt" />
            <Button variant="outline" className="mt-4" onClick={() => document.getElementById("file-upload")?.click()}>
              Browse Files
            </Button>
          </div>
          
          {!analysisComplete && (
            <Button 
              className="w-full mt-4" 
              onClick={onAnalyze}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing Document...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Analyze with AI
                </>
              )}
            </Button>
          )}
          
          {analysisComplete && (
            <div className="mt-4 p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-2 text-green-600">
                <Check className="h-5 w-5" />
                <span className="font-medium">Analysis Complete!</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                AI has extracted requirements, evaluation criteria, and key information.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Project Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Internal Project Name</Label>
              <Input 
                placeholder="e.g., VA IT Modernization 2025"
                value={formData.internalProjectName}
                onChange={(e) => setFormData({ ...formData, internalProjectName: e.target.value })}
              />
            </div>
            <div>
              <Label>Proposal Manager</Label>
              <Select value={formData.proposalManager} onValueChange={(v) => setFormData({ ...formData, proposalManager: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select manager" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sheyla">Sheyla Blackman</SelectItem>
                  <SelectItem value="sarah">Sarah Johnson</SelectItem>
                  <SelectItem value="mike">Mike Davis</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Internal Deadline</Label>
              <Input 
                type="date"
                value={formData.internalDeadline}
                onChange={(e) => setFormData({ ...formData, internalDeadline: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Bid Decision</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-3">
              {[
                { value: "pending", label: "Pending Review", color: "bg-gray-500" },
                { value: "go", label: "GO - Pursue", color: "bg-green-500" },
                { value: "conditional", label: "Conditional", color: "bg-yellow-500" },
                { value: "no-go", label: "NO-GO", color: "bg-red-500" },
              ].map((option) => (
                <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="bidDecision"
                    value={option.value}
                    checked={formData.bidDecision === option.value}
                    onChange={(e) => setFormData({ ...formData, bidDecision: e.target.value })}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    formData.bidDecision === option.value 
                      ? `${option.color} border-transparent` 
                      : "border-muted-foreground"
                  }`} />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Step 2: Requirements Analysis
function Step2Requirements({ formData }: any) {
  const { extractedRequirements } = formData;
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Extracted Requirements</h3>
        <Badge variant="outline" className="gap-1">
          <Sparkles className="h-3 w-3" />
          AI Extracted
        </Badge>
      </div>

      <Accordion type="multiple" defaultValue={["mandatory", "technical"]} className="space-y-2">
        <AccordionItem value="mandatory" className="border rounded-lg px-4">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-500" />
              Mandatory Requirements ({extractedRequirements.mandatory.length})
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2">
              {extractedRequirements.mandatory.map((req: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm p-2 bg-red-50 dark:bg-red-950 rounded">
                  <Checkbox id={`mandatory-${i}`} />
                  <label htmlFor={`mandatory-${i}`} className="cursor-pointer">{req}</label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="desirable" className="border rounded-lg px-4">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-yellow-500" />
              Desirable Requirements ({extractedRequirements.desirable.length})
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2">
              {extractedRequirements.desirable.map((req: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm p-2 bg-yellow-50 dark:bg-yellow-950 rounded">
                  <Checkbox id={`desirable-${i}`} />
                  <label htmlFor={`desirable-${i}`} className="cursor-pointer">{req}</label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="technical" className="border rounded-lg px-4">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-blue-500" />
              Technical Requirements ({extractedRequirements.technical.length})
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2">
              {extractedRequirements.technical.map((req: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm p-2 bg-blue-50 dark:bg-blue-950 rounded">
                  <Checkbox id={`technical-${i}`} />
                  <label htmlFor={`technical-${i}`} className="cursor-pointer">{req}</label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="security" className="border rounded-lg px-4">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-purple-500" />
              Security Requirements ({extractedRequirements.security.length})
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2">
              {extractedRequirements.security.map((req: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm p-2 bg-purple-50 dark:bg-purple-950 rounded">
                  <Checkbox id={`security-${i}`} />
                  <label htmlFor={`security-${i}`} className="cursor-pointer">{req}</label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

// Step 3: Scope of Work
function Step3ScopeOfWork({ formData }: any) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Scope of Work Analysis</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {formData.tasks.map((task: any) => (
                <li key={task.id} className="p-3 border rounded-lg">
                  <p className="font-medium">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.description}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Deliverables</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {formData.deliverables.map((del: any) => (
                <li key={del.id} className="p-3 border rounded-lg flex justify-between items-center">
                  <span className="font-medium">{del.name}</span>
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {del.dueDate}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Step 4: Team & Capabilities
function Step4TeamCapabilities({ formData, setFormData }: any) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Team & Capabilities Assessment</h3>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Key Personnel</CardTitle>
          <CardDescription>Assign team members to required roles</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {["Program Manager", "Technical Lead", "Cloud Architect", "Cybersecurity SME"].map((role) => (
              <div key={role} className="flex items-center gap-4">
                <Label className="w-40">{role}</Label>
                <Select>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sheyla">Sheyla Blackman</SelectItem>
                    <SelectItem value="sarah">Sarah Johnson</SelectItem>
                    <SelectItem value="mike">Mike Davis</SelectItem>
                    <SelectItem value="hire">To Be Hired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Capability Gaps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg border border-yellow-200">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                <span className="font-medium">CMMI Level 3</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">Currently at Level 2. Consider teaming partner.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Step 5: Technical Approach
function Step5TechnicalApproach({ formData, setFormData }: any) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Technical Approach</h3>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            AI-Assisted Content Generation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Technical Approach Narrative</Label>
            <Textarea 
              placeholder="Describe your technical approach..."
              rows={8}
              value={formData.technicalApproach}
              onChange={(e) => setFormData({ ...formData, technicalApproach: e.target.value })}
            />
          </div>
          <Button variant="outline">
            <Sparkles className="h-4 w-4 mr-2" />
            Generate with AI
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Win Themes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {["VA Experience", "SDVOSB Set-Aside", "Cloud Expertise", "Security Focus"].map((theme) => (
              <Badge key={theme} variant="secondary" className="px-3 py-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                {theme}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Step 6: Management Approach
function Step6ManagementApproach({ formData, setFormData }: any) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Management Approach</h3>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Management Narrative</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea 
            placeholder="Describe your management approach..."
            rows={6}
            value={formData.managementApproach}
            onChange={(e) => setFormData({ ...formData, managementApproach: e.target.value })}
          />
          <Button variant="outline" className="mt-4">
            <Sparkles className="h-4 w-4 mr-2" />
            Generate with AI
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Risk Register</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { risk: "CMMI Level 3 gap", mitigation: "Partner with certified firm" },
              { risk: "Tight proposal timeline", mitigation: "Dedicated proposal team" },
              { risk: "Competitive pricing", mitigation: "Value-based pricing strategy" },
            ].map((item, i) => (
              <div key={i} className="p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                  <span className="font-medium">{item.risk}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Mitigation: {item.mitigation}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Step 7: Pricing
function Step7Pricing({ formData, setFormData }: any) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Pricing & Cost Volume</h3>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pricing Structure</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Contract Type</Label>
            <Select value={formData.pricingStructure} onValueChange={(v) => setFormData({ ...formData, pricingStructure: v })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ffp">Firm Fixed Price (FFP)</SelectItem>
                <SelectItem value="tm">Time & Materials (T&M)</SelectItem>
                <SelectItem value="cost_plus">Cost Plus</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label>Total Estimated Value</Label>
            <Input 
              placeholder="$0.00"
              value={formData.totalEstimate}
              onChange={(e) => setFormData({ ...formData, totalEstimate: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Labor Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            {[
              { category: "Program Manager", rate: "$175/hr", hours: "2,080" },
              { category: "Technical Lead", rate: "$165/hr", hours: "2,080" },
              { category: "Cloud Architect", rate: "$185/hr", hours: "1,040" },
              { category: "Cybersecurity SME", rate: "$170/hr", hours: "1,040" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between p-2 bg-muted rounded">
                <span>{item.category}</span>
                <span>{item.rate} × {item.hours} hrs</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Step 8: Compliance Matrix
function Step8Compliance({ formData }: any) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Compliance Matrix</h3>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-500">5 Compliant</Badge>
          <Badge className="bg-yellow-500">1 Partial</Badge>
          <Badge className="bg-red-500">0 Non-Compliant</Badge>
        </div>
      </div>
      
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            {formData.complianceItems.map((item: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                <span>{item.requirement}</span>
                <Badge className={
                  item.status === "compliant" ? "bg-green-500" :
                  item.status === "partial" ? "bg-yellow-500" : "bg-red-500"
                }>
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Overall Compliance Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Progress value={92} className="flex-1" />
            <span className="text-2xl font-bold text-green-600">92%</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Step 9: Review & Export
function Step9ReviewExport({ formData, solicitation }: any) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Review & Export</h3>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Analysis Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Solicitation</p>
              <p className="font-medium">{solicitation.title}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Agency</p>
              <p className="font-medium">{solicitation.agency}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Response Due</p>
              <p className="font-medium">{solicitation.responseDate}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Bid Decision</p>
              <Badge className={
                formData.bidDecision === "go" ? "bg-green-500" :
                formData.bidDecision === "no-go" ? "bg-red-500" :
                formData.bidDecision === "conditional" ? "bg-yellow-500" : "bg-gray-500"
              }>
                {formData.bidDecision.toUpperCase()}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Export Options</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Export as PDF
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Export as Word
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Compliance Matrix (Excel)
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileText className="h-6 w-6 mb-2" />
              Executive Brief (PPT)
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Review Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea 
            placeholder="Add any final notes or comments..."
            rows={4}
            value={formData.reviewNotes}
            onChange={(e: any) => {}}
          />
        </CardContent>
      </Card>
    </div>
  );
}
