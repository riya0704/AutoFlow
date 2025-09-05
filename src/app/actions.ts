'use server';

import { summarizeAssignment, type SummarizeAssignmentOutput } from '@/ai/flows/summarize-assignment';
import { identifyStakeholders, type IdentifyStakeholdersOutput } from '@/ai/flows/identify-stakeholders';
import { predictKpis, type PredictKpisOutput } from '@/ai/flows/predict-kpis';
import {
  generateSecurityPrivacyCompliancePrompts,
  type GenerateSecurityPrivacyCompliancePromptsOutput,
} from '@/ai/flows/generate-security-privacy-compliance-prompts';

export interface AnalysisResult {
  summary: SummarizeAssignmentOutput;
  stakeholders: IdentifyStakeholdersOutput;
  kpis: PredictKpisOutput;
  security: GenerateSecurityPrivacyCompliancePromptsOutput;
}

export async function analyzeDocument(documentText: string): Promise<{ data: AnalysisResult | null; error: string | null; }> {
  if (!documentText || documentText.trim().length < 50) {
    return { data: null, error: "Please provide a document with at least 50 characters." };
  }

  try {
    const [summary, stakeholders, kpis, security] = await Promise.all([
      summarizeAssignment(documentText),
      identifyStakeholders({ assignmentDetails: documentText }),
      predictKpis({ assignmentDetails: documentText }),
      generateSecurityPrivacyCompliancePrompts({ assignmentDetails: documentText }),
    ]);

    return { data: { summary, stakeholders, kpis, security }, error: null };
  } catch (e) {
    console.error("Error analyzing document:", e);
    return { data: null, error: "An error occurred during analysis. Please try again." };
  }
}
