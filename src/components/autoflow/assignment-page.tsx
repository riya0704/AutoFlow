'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { analyzeDocument, type AnalysisResult } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/layout/header';
import { OutputCard } from './output-card';
import { KpiCardContent } from './kpi-card-content';
import { WorkflowDiagram } from './workflow-diagram';
import { RolloutPlanVisual } from './rollout-plan-visual';
import { Input } from '@/components/ui/input';

// Icons for cards
import { FileText, Users, Target, Workflow, ShieldCheck, Milestone, Lightbulb, AlertTriangle, Code, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AssignmentPage() {
  const [documentText, setDocumentText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setIsLoading(true);
    setAnalysisResult(null);
    const { data, error } = await analyzeDocument(documentText);
    setIsLoading(false);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error,
      });
    } else if (data) {
      setAnalysisResult(data);
      toast({
        title: 'Analysis Complete',
        description: 'Your document has been successfully analyzed.',
      });
    }
  };

  const placeholderText =
    'Paste your real-world B2B operational use-case here. Describe the problem, the current process, and why it needs automation. The more detail you provide, the better the AI-powered analysis will be. For example, start with a department like Finance and a problem like "messy invoices"...';
  
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pb-16">
        <Card className="mb-8 shadow-lg border-primary/20 bg-card">
          <CardContent className="p-6">
            <h2 className="font-headline text-2xl font-bold mb-4 text-foreground">1. Document Your Use Case</h2>
            <Textarea
              value={documentText}
              onChange={(e) => setDocumentText(e.target.value)}
              placeholder={placeholderText}
              className="min-h-[200px] text-base focus:ring-2 focus:ring-primary/50"
              disabled={isLoading}
            />
            <Button
              onClick={handleAnalysis}
              disabled={isLoading || documentText.length < 50}
              className="mt-4 w-full sm:w-auto"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Generate Analysis <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {analysisResult && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in-50 duration-500">
            {/* Title & Summary */}
            <OutputCard title="Title & Summary" icon={FileText} className="lg:col-span-3">
              <h3 className="text-2xl font-bold font-headline mb-2">{analysisResult.summary.title}</h3>
              <p className="text-lg text-muted-foreground">{analysisResult.summary.summary}</p>
            </OutputCard>
            
            {/* Problem & Evidence */}
            <OutputCard title="Problem & Evidence" icon={Lightbulb}>
              <Textarea placeholder="Describe the pain point in detail..." className="min-h-[120px] mb-4" />
              <Input placeholder="Link to evidence (stat, report, etc.)" />
            </OutputCard>
            
            {/* Stakeholders */}
            <OutputCard title="Stakeholders" icon={Users}>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-1">Involved Parties</h4>
                  <p className="text-muted-foreground">{analysisResult.stakeholders.stakeholders}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Beneficiaries</h4>
                  <p className="text-muted-foreground">{analysisResult.stakeholders.benefits}</p>
                </div>
              </div>
            </OutputCard>
            
            {/* KPIs & Impact */}
            <OutputCard title="KPIs & Impact" icon={Target}>
              <KpiCardContent kpis={analysisResult.kpis.kpis} />
            </OutputCard>
            
            {/* Multi-Step Use Case */}
            <OutputCard title="Multi-Step Use Case" icon={Workflow} className="md:col-span-2">
              <Textarea placeholder="Describe the full workflow, stages, and systems involved..." className="min-h-[150px]" />
              <WorkflowDiagram />
            </OutputCard>
            
            {/* Development Approach */}
            <OutputCard title="Development Approach" icon={Code}>
              <Textarea placeholder="Explain how you’d build it, step by step. Mention APIs, integrations, or tools." className="min-h-[150px]" />
            </OutputCard>

            {/* Failure Modes */}
            <OutputCard title="Failure Modes" icon={AlertTriangle} className="md:col-span-1">
               <Textarea placeholder="Describe at least two things that can go wrong and how to recover." className="min-h-[150px]" />
            </OutputCard>
            
            {/* Security & Privacy */}
            <OutputCard title="Security & Privacy" icon={ShieldCheck} className="md:col-span-2">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-1">Data Sensitivity Issues</h4>
                  <p className="text-muted-foreground">{analysisResult.security.dataSensitivityIssues}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Data Handling Procedures</h4>
                  <p className="text-muted-foreground">{analysisResult.security.dataHandlingProcedures}</p>
                </div>
                 <div>
                  <h4 className="font-semibold mb-1">Recovery Methods</h4>
                  <p className="text-muted-foreground">{analysisResult.security.recoveryMethods}</p>
                </div>
              </div>
            </OutputCard>
            
            {/* Rollout Plan */}
            <OutputCard title="Rollout Plan" icon={Milestone} className="md:col-span-3">
              <Textarea placeholder="Roughly explain how this could be implemented in phases." className="min-h-[120px]" />
              <RolloutPlanVisual />
            </OutputCard>
          </div>
        )}
      </main>
    </div>
  );
}
